# Upload website files to S3
resource "aws_s3_object" "website_files" {
  for_each = {
    "index.html" = "../index.html"
    "style.css"  = "../style.css"
    "script.js"  = "../script.js"
  }

  bucket       = aws_s3_bucket.website.bucket
  key          = each.key
  source       = each.value
  content_type = lookup(local.mime_types, split(".", each.key)[length(split(".", each.key)) - 1], "application/octet-stream")
  etag         = filemd5(each.value)
}

locals {
  mime_types = {
    "html" = "text/html"
    "css"  = "text/css"
    "js"   = "application/javascript"
    "json" = "application/json"
    "png"  = "image/png"
    "jpg"  = "image/jpeg"
    "jpeg" = "image/jpeg"
    "gif"  = "image/gif"
    "svg"  = "image/svg+xml"
    "ico"  = "image/x-icon"
  }
}