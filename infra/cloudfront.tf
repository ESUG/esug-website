resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "${var.project_name}-oac"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  default_root_object = "index.html"
  comment             = "${var.project_name} static site"
  # Cheapest edge tier (North America/Europe/UK) -- fine for a European
  # conference site; widen if you expect meaningful traffic from further
  # afield.
  price_class = "PriceClass_100"

  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = "s3-${var.project_name}"
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  # ESUG's ApptiveGrid space, which holds the list of companies using
  # Smalltalk. ApptiveGrid sends no CORS headers, so the site and the native
  # apps read the list through CloudFront instead (see the "Companies" cache
  # behavior below).
  origin {
    domain_name = "app.apptivegrid.de"
    origin_id   = "apptivegrid"

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  default_cache_behavior {
    allowed_methods         = ["GET", "HEAD"]
    cached_methods          = ["GET", "HEAD"]
    target_origin_id        = "s3-${var.project_name}"
    viewer_protocol_policy  = "redirect-to-https"
    compress                = true
    # AWS-managed "CachingOptimized" policy.
    cache_policy_id         = "658327ea-f89d-4fab-a63d-7e88639e58f6"
  }

  # The data folder holds content the native apps read from the website
  # after they are in the stores, such as the conference program
  # (app/services/remote-content.js). The apps run at https://localhost, so
  # the browser in them only lets them read these files with CORS headers.
  ordered_cache_behavior {
    path_pattern            = "data/*"
    allowed_methods         = ["GET", "HEAD", "OPTIONS"]
    cached_methods          = ["GET", "HEAD"]
    target_origin_id        = "s3-${var.project_name}"
    viewer_protocol_policy  = "redirect-to-https"
    compress                = true
    # AWS-managed "CachingOptimized" policy.
    cache_policy_id         = "658327ea-f89d-4fab-a63d-7e88639e58f6"
    # AWS-managed "SimpleCORS" policy: Access-Control-Allow-Origin: *
    response_headers_policy_id = "60669652-455b-4ae9-85a4-c4c02393f86c"
  }

  # Companies: the one ApptiveGrid view the Companies page reads
  # (app/services/remote-content.js), passed on as is. Only this exact path
  # goes to ApptiveGrid, so the distribution is not an open proxy for it.
  # Not cached, so a company added in the grid shows up at once; the query
  # string (layout, pageSize, pageIndex) is passed on.
  ordered_cache_behavior {
    path_pattern           = "api/a/6229d48b322a681a3a99ce35/6b1fb6cee353f36f9179baa9/BDOmRVrRfuAzfyGa0wk2MzubjFOjUzUblB0RZ0cU3clqVrSlMSh/grids/Cu4ouEgVOLM/entities"
    allowed_methods        = ["GET", "HEAD", "OPTIONS"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = "apptivegrid"
    viewer_protocol_policy = "redirect-to-https"
    compress               = true
    # AWS-managed "CachingDisabled" policy.
    cache_policy_id = "4135ea2d-6df8-44a3-9df3-4b5a84be39ad"
    # AWS-managed "AllViewerExceptHostHeader" policy: passes on the query
    # string, and lets ApptiveGrid see its own host name.
    origin_request_policy_id = "b689b0a8-53d0-40ab-baf2-68738e2966ac"
    # AWS-managed "SimpleCORS" policy: Access-Control-Allow-Origin: *
    response_headers_policy_id = "60669652-455b-4ae9-85a4-c4c02393f86c"
  }

  # The Ember router uses history-mode URLs (e.g. /venue, /talk/123).
  # S3/CloudFront know nothing about client-side routes, so a hard refresh
  # or deep link on any non-root path would otherwise 403 (private bucket)
  # or 404. Both cases fall back to index.html so the Ember router can take
  # over and resolve the route itself.
  custom_error_response {
    error_code         = 403
    response_code      = 200
    response_page_path = "/index.html"
  }

  custom_error_response {
    error_code         = 404
    response_code      = 200
    response_page_path = "/index.html"
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }
}
