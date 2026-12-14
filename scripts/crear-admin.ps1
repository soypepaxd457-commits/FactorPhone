$ErrorActionPreference = "Stop"
Push-Location (Split-Path -Parent $PSScriptRoot)
$previousEncoding = $OutputEncoding
try {
    $OutputEncoding = [Text.UTF8Encoding]::new($false)
    $email = Read-Host "Correo del administrador"
    $first = Read-Host "Contrasena (15 a 128 caracteres)" -AsSecureString
    $second = Read-Host "Repetir contrasena" -AsSecureString
    $password = [Net.NetworkCredential]::new("", $first).Password
    if ($password -cne [Net.NetworkCredential]::new("", $second).Password) { throw "Las claves no coinciden." }
    @{ email = $email; password = $password } | ConvertTo-Json -Compress | & .\.factor-phone\node-v24.24.0-win-x64\node.exe .\scripts\admin.mjs
} finally {
    $password = $null
    $OutputEncoding = $previousEncoding
    Pop-Location
}
