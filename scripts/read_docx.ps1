Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead('c:\Users\Dell\Desktop\Services_Catalog.docx')
$entry = $zip.GetEntry('word/document.xml')
$stream = $entry.Open()
$reader = New-Object System.IO.StreamReader($stream)
$xml = $reader.ReadToEnd()
$reader.Close()
$zip.Dispose()

[xml]$doc = $xml
$ns = @{w='http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
$paragraphs = Select-Xml -Xml $doc -Namespace $ns -XPath '//w:p'
$lines = @()
foreach ($p in $paragraphs) {
    $texts = Select-Xml -Xml $p.Node -Namespace $ns -XPath './/w:t' | ForEach-Object { $_.Node.InnerText }
    $line = -join $texts
    if ($line.Trim()) {
        $lines += $line.Trim()
    }
}
$lines | Out-File -FilePath 'c:\Users\Dell\.gemini\antigravity\scratch\aidigitools\extracted_services.txt' -Encoding utf8
Write-Output "Successfully extracted $($lines.Count) lines to extracted_services.txt"
