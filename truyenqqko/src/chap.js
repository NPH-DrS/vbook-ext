function execute(url) {
    let response = fetch(url);
    if (!response.ok) return null;

    let doc = response.html();
    let data = [];

    doc.select('.chapter_content img.lazy').forEach(e => {
        let src = e.attr('src');
        if (!src || src.indexOf('data:') === 0) {
            src = e.attr('data-original');
        }
        if (src) data.push(src);
    });

    return Response.success(data);
}