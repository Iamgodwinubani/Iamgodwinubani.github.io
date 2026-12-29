// Sends www.godwinubani.me to godwinubani.me, keeping the page address.
const worker = {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = "godwinubani.me";
    return Response.redirect(url.toString(), 301);
  },
};

export default worker;
