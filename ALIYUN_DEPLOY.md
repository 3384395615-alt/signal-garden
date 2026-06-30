# Deploy to Alibaba Cloud OSS

Signal Garden is a static site, so Alibaba Cloud OSS is enough for hosting.

## 1. Create an OSS bucket

In the Alibaba Cloud console:

1. Create an OSS bucket in a China mainland region close to your users.
2. Keep the bucket name globally unique.
3. Enable static website hosting.
4. Set the default homepage to `index.html`.
5. For stable browser access, bind a custom domain to the bucket.

If the bucket is in mainland China and you bind a domain, the domain normally needs ICP filing.

## 2. Install ossutil

Install Alibaba Cloud `ossutil` from the official OSS documentation, then make sure this works:

```powershell
ossutil version
```

## 3. Set credentials locally

Create a RAM user or role with limited OSS permissions for the target bucket. Do not paste keys into chat.

```powershell
$env:ALIYUN_ACCESS_KEY_ID="your-access-key-id"
$env:ALIYUN_ACCESS_KEY_SECRET="your-access-key-secret"
```

For a persistent setup, store these in your Windows user environment variables instead of setting them only for one terminal session.

## 4. Upload the website

Replace the bucket and endpoint with your real values:

```powershell
.\deploy\aliyun-oss.ps1 `
  -Bucket "your-bucket-name" `
  -Endpoint "oss-cn-hangzhou.aliyuncs.com"
```

If you deploy under a subdirectory:

```powershell
.\deploy\aliyun-oss.ps1 `
  -Bucket "your-bucket-name" `
  -Endpoint "oss-cn-hangzhou.aliyuncs.com" `
  -Prefix "signal-garden"
```

## Notes

- Use the custom domain URL for sharing with people in China.
- Add CDN in front of OSS if traffic grows or latency matters.
- Keep `index.html` uncached or lightly cached so updates appear quickly.
