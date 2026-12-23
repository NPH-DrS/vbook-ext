load('config.js');
function execute() {
    return Response.success([
        {title: "Trang chủ", input: "", script: "gen.js"},
        {title: "Vietnamese", input: "tag/coser+vietnamese/", script: "gen.js"},
    ]);
}