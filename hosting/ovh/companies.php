<?php

// Passes on ESUG's ApptiveGrid list of companies using Smalltalk.
// ApptiveGrid sends no CORS headers, so the app reads the list through its own
// site (app/services/remote-content.js); .htaccess sends that path here.
//
// The address is fixed, including the query string, so this is not an open
// proxy. When ApptiveGrid doesn't answer, the app keeps its bundled list.

const COMPANIES_URL = 'https://app.apptivegrid.de/api/a/6229d48b322a681a3a99ce35/6b1fb6cee353f36f9179baa9/BDOmRVrRfuAzfyGa0wk2MzubjFOjUzUblB0RZ0cU3clqVrSlMSh/grids/Cu4ouEgVOLM/entities?layout=key&pageSize=300&pageIndex=1';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=utf-8');

$request = curl_init(COMPANIES_URL);
curl_setopt_array($request, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Accept: application/json'],
    CURLOPT_CONNECTTIMEOUT => 4,
    // Less than the app's own limit of 10 seconds.
    CURLOPT_TIMEOUT => 8,
]);
$body = curl_exec($request);
$status = curl_getinfo($request, CURLINFO_HTTP_CODE);

if ($body === false || $status !== 200) {
    http_response_code(502);
    echo '{"error":"The companies list is not available"}';
    exit;
}

echo $body;
