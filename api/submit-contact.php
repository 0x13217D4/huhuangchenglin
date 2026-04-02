<?php
/**
 * ========================================
 * 联系表单提交处理接口
 * Contact Form Submission Handler
 * ========================================
 */

// 启用错误日志记录（不输出到浏览器）
error_reporting(E_ALL);
ini_set('log_errors', 1);
ini_set('display_errors', 0);

// 设置响应头为 JSON 格式
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type, X-Requested-With');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');

// 只允许 POST 请求
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => '仅支持 POST 请求方法'
    ]);
    exit;
}

// CSRF 保护：检查 Referer/Origin（可选，根据实际需求启用）
/*
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
$referer = isset($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : '';
$allowedOrigins = ['https://about.starlumina.com', 'https://www.starlumina.com'];
if (!empty($origin) && !in_array($origin, $allowedOrigins)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => '未授权的请求来源']);
    exit;
}
*/

/**
 * 数据清理和验证函数
 */
function sanitizeInput($data) {
    // 去除首尾空格
    $data = trim($data);
    // 移除所有 HTML 和 PHP 标签，防止 XSS 和代码注入
    $data = strip_tags($data);
    // 移除危险字符（空字节、换行符注入等）
    $data = str_replace(["\0", "\r", "\n"], '', $data);
    // 转义特殊字符，防止 XSS
    $data = htmlspecialchars($data, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    return $data;
}

/**
 * 增强的 XSS 过滤函数
 */
function filterXSS($data) {
    // 移除所有 HTML 标签
    $data = strip_tags($data);
    // 移除 JavaScript 协议
    $data = preg_replace('/javascript:/i', '', $data);
    // 移除 data: URI（可能包含恶意代码）
    $data = preg_replace('/data:\s*text\/html/i', '', $data);
    // 移除事件处理器
    $data = preg_replace('/on\w+\s*=/i', '', $data);
    return $data;
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

function get_client_ip() {
    $ipaddress = '';
    if (isset($_SERVER['HTTP_CLIENT_IP'])) {
        $ipaddress = $_SERVER['HTTP_CLIENT_IP'];
    } elseif (isset($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $ipaddress = $_SERVER['HTTP_X_FORWARDED_FOR'];
    } else {
        $ipaddress = $_SERVER['REMOTE_ADDR'];
    }
    return $ipaddress;
}

/**
 * 发送企业微信通知
 */
function sendWechatNotification($data) {
    $webhook = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=7572e723-13e5-4385-8531-a3aa20e15d1b';
    
    // 构建 markdown 格式的消息内容
    $content = "### 📬 新的联系表单提交\n";
    $content .= "> **提交时间**: {$data['timestamp']}\n";
    $content .= "> **提交者**: {$data['name']}\n";
    $content .= "> **邮箱**: {$data['email']}\n";
    $content .= "> **IP 地址**: {$data['ip_address']}\n\n";
    $content .= "**消息内容**:\n{$data['message']}";
    
    $postData = [
        'msgtype' => 'markdown',
        'markdown' => [
            'content' => $content
        ]
    ];
    
    // 使用 cURL 发送请求
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $webhook);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($postData, JSON_UNESCAPED_UNICODE));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json'
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 5); // 设置超时时间为 5 秒
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    
    curl_close($ch);
    
    // 记录推送结果到日志
    if ($httpCode === 200) {
        error_log('企业微信推送成功：' . $response);
    } else {
        error_log('企业微信推送失败 - HTTP 状态码：' . $httpCode . ', 错误：' . $error . ', 响应：' . $response);
    }
}

// 获取客户端 IP
$clientIP = get_client_ip();

// 频率限制：检查同一 IP 在最近 1 分钟内的提交次数
$rateLimitFile = __DIR__ . '/../json/rate_limit.json';
$timeWindow = 60; // 秒
$maxSubmissions = 3; // 最多允许提交次数

// 确保频率限制文件目录存在且可写
$rateLimitDir = dirname($rateLimitFile);
if (!is_dir($rateLimitDir)) {
    if (!mkdir($rateLimitDir, 0755, true)) {
        error_log('无法创建频率限制目录：' . $rateLimitDir);
    }
}

if (file_exists($rateLimitFile)) {
    $rateData = json_decode(file_get_contents($rateLimitFile), true);
    $currentTime = time();
    
    // 清理过期记录
    if (is_array($rateData)) {
        foreach ($rateData as $ip => $timestamps) {
            $validTimestamps = array_filter($timestamps, function($ts) use ($currentTime, $timeWindow) {
                return ($currentTime - $ts) < $timeWindow;
            });
            
            if (empty($validTimestamps)) {
                unset($rateData[$ip]);
            } else {
                $rateData[$ip] = array_values($validTimestamps);
            }
        }
        
        // 检查当前 IP 是否超过限制
        if (isset($rateData[$clientIP]) && count($rateData[$clientIP]) >= $maxSubmissions) {
            // 计算还需要等待多久
            $oldestTimestamp = min($rateData[$clientIP]);
            $waitTime = $timeWindow - ($currentTime - $oldestTimestamp);
            $waitTime = max(1, $waitTime); // 至少等待 1 秒
            
            http_response_code(429);
            echo json_encode([
                'success' => false,
                'message' => '提交过于频繁，请稍后再试',
                'retryAfter' => $waitTime,
                'reason' => '为了保护系统安全，同一 IP 在 60 秒内最多只能提交 3 次'
            ]);
            exit;
        }
    } else {
        $rateData = [];
    }
} else {
    $rateData = [];
}

// 记录当前提交时间
if (!isset($rateData[$clientIP])) {
    $rateData[$clientIP] = [];
}
$rateData[$clientIP][] = time();

// 保存频率限制数据
file_put_contents($rateLimitFile, json_encode($rateData, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

// 获取并验证表单数据
$raw_name = isset($_POST['name']) ? $_POST['name'] : '';
$raw_email = isset($_POST['email']) ? $_POST['email'] : '';
$raw_message = isset($_POST['message']) ? $_POST['message'] : '';

// 记录原始输入以便调试
error_log('原始输入 - name: ' . $raw_name . ', email: ' . $raw_email . ', message: ' . $raw_message);

// 首先应用 XSS 过滤，然后清理输入
$name = filterXSS(sanitizeInput($raw_name));
$email = filterXSS(sanitizeInput($raw_email));
$message = filterXSS(sanitizeInput($raw_message));

// 记录清理后的输入
error_log('清理后 - name: ' . $name . ', email: ' . $email . ', message: ' . $message);

// 验证必填字段
$errors = [];

// 姓名验证 - 只防攻击，不限制字符类型和长度（除了最大值）
if (empty($name)) {
    $errors[] = '姓名不能为空';
} elseif (strlen($name) > 100) {
    $errors[] = '姓名不能超过 100 个字符';
} elseif (preg_match('/[<>"]/', $name)) {
    // 阻止 HTML/JS 注入（只检查最危险的字符）
    $errors[] = '姓名包含非法字符';
} elseif (preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $name)) {
    // 阻止控制字符（但允许换行符和制表符）
    $errors[] = '姓名包含非法字符';
}

if (empty($email)) {
    $errors[] = '邮箱不能为空';
} elseif (!validateEmail($email)) {
    $errors[] = '邮箱格式不正确';
}

if (empty($message)) {
    $errors[] = '消息内容不能为空';
} elseif (strlen($message) > 1000) {
    $errors[] = '消息内容不能超过 1000 个字符';
}

// 如果有验证错误，返回错误信息
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => '表单验证失败',
        'errors' => $errors
    ]);
    exit;
}

// 确保存储目录存在（网站根目录的 json 文件夹）
$storageDir = __DIR__ . '/../json';
if (!is_dir($storageDir)) {
    if (!mkdir($storageDir, 0755, true)) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => '服务器配置错误：无法创建存储目录'
        ]);
        exit;
    }
}

// 设置目录权限
@chmod($storageDir, 0755);

// 准备存储的数据
$submissionData = [
    'id' => uniqid('sub_', true),
    'timestamp' => date('Y-m-d H:i:s'),
    'timestamp_unix' => time(),
    'name' => $name,
    'email' => $email,
    'message' => $message,
    'ip_address' => $clientIP,
    'user_agent' => isset($_SERVER['HTTP_USER_AGENT']) ? sanitizeInput($_SERVER['HTTP_USER_AGENT']) : 'Unknown'
];

// 方案 1：每个提交生成独立文件
$filename = 'submission_' . date('Ymd_His') . '_' . substr(md5(uniqid()), 0, 6) . '.json';
$filePath = $storageDir . '/' . $filename;

// 方案 2：追加到统一文件（取消下面注释使用此方案）
/*
$unifiedFile = $storageDir . '/submissions.json';
if (file_exists($unifiedFile)) {
    $existingData = json_decode(file_get_contents($unifiedFile), true);
    if (!is_array($existingData)) {
        $existingData = [];
    }
    $existingData[] = $submissionData;
    file_put_contents($unifiedFile, json_encode($existingData, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
} else {
    file_put_contents($unifiedFile, json_encode([$submissionData], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
}
*/

// 写入文件
try {
    $jsonData = json_encode($submissionData, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    
    // 使用临时文件避免并发写入问题
    $tmpFile = tempnam($storageDir, 'tmp_');
    if ($tmpFile === false) {
        throw new Exception('无法创建临时文件');
    }
    
    if (file_put_contents($tmpFile, $jsonData, LOCK_EX) === false) {
        throw new Exception('文件写入失败');
    }
    
    // 重命名临时文件到目标文件（原子操作）
    if (!rename($tmpFile, $filePath)) {
        @unlink($tmpFile); // 清理临时文件
        throw new Exception('无法保存文件');
    }
    
    // 设置文件权限
    @chmod($filePath, 0644);
    
    // 发送企业微信通知
    sendWechatNotification($submissionData);
    
    echo json_encode([
        'success' => true,
        'message' => '消息已成功发送！我会尽快回复您。',
        'submission_id' => $submissionData['id'],
        'timestamp' => $submissionData['timestamp']
    ]);
    
} catch (Exception $e) {
    // 记录错误到日志（不输出到浏览器）
    error_log('联系表单提交错误：' . $e->getMessage());
    
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => '服务器错误：消息保存失败，请稍后重试',
        'error' => 'Internal Server Error'
    ]);
}
