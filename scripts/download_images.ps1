$u='https://simonasingh-portfolio.netlify.app/'
$html=(Invoke-WebRequest -UseBasicParsing $u).Content
$i=0
$matches = [regex]::Matches($html,'data:image\/(?:png|jpeg);base64,([A-Za-z0-9+/=]+)')
foreach ($m in $matches) {
  $b = $m.Groups[1].Value
  $path = Join-Path 'src\assets\remote' ("remote_img_{0}.png" -f $i)
  [IO.File]::WriteAllBytes($path, [Convert]::FromBase64String($b))
  Write-Output $path
  $i++
}
