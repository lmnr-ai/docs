// Apollo website visitor tracking. Mintlify loads every .js file in the repo on every page.
// Production only: skips `mintlify dev`, preview deployments, and laminarai.mintlify.dev.
if (window.location.hostname === "laminar.sh") {
  function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");
  o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
  o.onload=function(){window.trackingFunctions.onLoad({appId:"678514d0a0c3eb01b0cd58f4"})},
  document.head.appendChild(o)}initApollo();
}
