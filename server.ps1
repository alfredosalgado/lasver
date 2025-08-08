$http = [System.Net.HttpListener]::new()
$http.Prefixes.Add('http://localhost:8080/')
$http.Start()
Write-Host 'Server started at http://localhost:8080'
Start-Process 'http://localhost:8080'

while ($http.IsListening) {
    $context = $http.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $localPath = $request.Url.LocalPath
    if ($localPath -eq '/') {
        $localPath = '/index.html'
    }
    
    $filePath = Join-Path (Get-Location) $localPath.TrimStart('/')
    
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw -Encoding UTF8
        $buffer = [System.Text.Encoding]::UTF8.GetBytes($content)
        $response.ContentLength64 = $buffer.Length
        
        # Set content type based on file extension
        $extension = [System.IO.Path]::GetExtension($filePath)
        switch ($extension) {
            '.html' { $response.ContentType = 'text/html; charset=utf-8' }
            '.css' { $response.ContentType = 'text/css; charset=utf-8' }
            '.js' { $response.ContentType = 'application/javascript; charset=utf-8' }
            '.png' { $response.ContentType = 'image/png' }
            '.jpg' { $response.ContentType = 'image/jpeg' }
            '.jpeg' { $response.ContentType = 'image/jpeg' }
            default { $response.ContentType = 'text/plain; charset=utf-8' }
        }
        
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
    } else {
        $response.StatusCode = 404
        $errorContent = '404 - File Not Found'
        $buffer = [System.Text.Encoding]::UTF8.GetBytes($errorContent)
        $response.ContentLength64 = $buffer.Length
        $response.ContentType = 'text/plain; charset=utf-8'
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
    }
    
    $response.Close()
}