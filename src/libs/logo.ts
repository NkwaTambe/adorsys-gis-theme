// import logoTemplate from '../templates/logo.html';

// function addLogo() {
//     const headerWrapper = document.querySelector<HTMLDivElement>('#kc-page-title');
//     if (!headerWrapper) return;
//     headerWrapper.insertAdjacentHTML('afterend', logoTemplate);
// }

function hideRealmName() {
    const textToFind = "fineract";
    const allElements = document.getElementsByTagName('*');
    for (const element of Array.from(allElements) as HTMLElement[]) {
        if (element.id === 'kc-page-title') continue;

        const hasText = Array.from(element.childNodes).some(
            (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim().toLowerCase() === textToFind.toLowerCase()
        );

        if (hasText) {
            if (element.innerText.trim().toLowerCase() === textToFind.toLowerCase()) {
                element.style.display = 'none';
                return;
            }
        }
    }
}

window.addEventListener("load", async () => {
    // addLogo();
    hideRealmName();
});