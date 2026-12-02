param([Parameter(Mandatory=$true)][string[]]$ImagePath)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType=WindowsRuntime] | Out-Null
[Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType=WindowsRuntime] | Out-Null

$asTask = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 -and
  $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
} | Select-Object -First 1
function Receive-Operation($operation, [type]$type) {
  $task = $asTask.MakeGenericMethod($type).Invoke($null,@($operation))
  return $task.GetAwaiter().GetResult()
}
$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
if (-not $engine) { throw 'Windows OCR recognizer is unavailable.' }
foreach ($inputFile in $ImagePath) {
  $full = (Resolve-Path -LiteralPath $inputFile).Path
  $file = Receive-Operation ([Windows.Storage.StorageFile]::GetFileFromPathAsync($full)) ([Windows.Storage.StorageFile])
  $stream = Receive-Operation ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  try {
    $decoder = Receive-Operation ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $bitmap = Receive-Operation ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    try {
      $result = Receive-Operation ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
      $lines = foreach ($line in $result.Lines) {
        $first = @($line.Words)[0].BoundingRect
        [ordered]@{text=$line.Text; x=$first.X; y=$first.Y}
      }
      [ordered]@{image=$full; width=$bitmap.PixelWidth; height=$bitmap.PixelHeight; lines=@($lines)} | ConvertTo-Json -Depth 4 -Compress
    } finally { $bitmap.Dispose() }
  } finally { $stream.Dispose() }
}
