param(
  [Parameter(Mandatory = $true)]
  [string]$Bucket,

  [Parameter(Mandatory = $true)]
  [string]$Endpoint,

  [string]$Prefix = ""
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command ossutil -ErrorAction SilentlyContinue)) {
  Write-Error "ossutil was not found. Install Alibaba Cloud ossutil first, then rerun this script."
}

foreach ($name in "ALIYUN_ACCESS_KEY_ID", "ALIYUN_ACCESS_KEY_SECRET") {
  if (-not [Environment]::GetEnvironmentVariable($name)) {
    Write-Error "Missing environment variable: $name"
  }
}

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$destination = "oss://$Bucket"
if ($Prefix) {
  $destination = "$destination/$Prefix"
}

$common = @(
  "--access-key-id", $env:ALIYUN_ACCESS_KEY_ID,
  "--access-key-secret", $env:ALIYUN_ACCESS_KEY_SECRET,
  "--endpoint", $Endpoint
)

ossutil cp "$root/index.html" "$destination/index.html" @common --meta "Cache-Control:no-cache" --force
ossutil cp "$root/styles.css" "$destination/styles.css" @common --meta "Cache-Control:public,max-age=31536000,immutable" --force
ossutil cp "$root/script.js" "$destination/script.js" @common --meta "Cache-Control:public,max-age=31536000,immutable" --force
ossutil cp "$root/assets" "$destination/assets" @common --recursive --meta "Cache-Control:public,max-age=31536000,immutable" --force

Write-Host "Uploaded Signal Garden to $destination"
Write-Host "Set the bucket static website index page to index.html in the Alibaba Cloud console."
