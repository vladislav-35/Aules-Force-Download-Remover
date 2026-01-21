function cleanForceDownload(url) {
    return url.replace(/[?&]forcedownload=1/, "");
}

function processLinks(root = document) {
    const links = root.querySelectorAll('a[href*="forcedownload=1"]');

    links.forEach(link => {
        link.href = cleanForceDownload(link.href);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });
}

// Initial run
processLinks();

// Handle dynamically added content (Moodle uses JS heavily)
const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
        mutation.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
                processLinks(node);
            }
        });
    }
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});
