(() => {
    const previewImages = {
        "Birth Certificate (BC)": "https://website-assets.studocu.com/img/document_thumbnails/5635b6e7e92cd90d465f49f0e30aed93/thumb_1200_1719.png",
        "National Identity Card (NIC)": "https://imgv2-1-f.scribdassets.com/img/document/933855650/original/8cb3936e96/1?v=1",
        Passport: "https://imgv2-2-f.scribdassets.com/img/document/1016434950/original/bc7de6a3b8/1?v=1"
    };
    window.renderPilgrimDocumentPreview = (row, documentName, available) => {
        const container = document.getElementById("document-preview-content");
        container.replaceChildren();

        if (!available) {
            const missing = document.createElement("p");
            missing.className = "rounded-xl border border-dashed border-gray-300 px-4 py-6 text-center text-sm text-gray-500 dark:border-gray-600 dark:text-gray-400";
            missing.textContent = "No preview is available because this document is marked missing.";
            container.append(missing);
            return;
        }

        const preview = document.createElement("section");
        preview.className = "overflow-hidden rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100";
        const body = document.createElement("div");
        body.className = "p-4";
        const imageUrl = previewImages[documentName];
        if (imageUrl) {
            const imageFrame = document.createElement("div");
            imageFrame.className = "rounded-xl border border-gray-200 bg-gray-50 p-2 dark:border-gray-700 dark:bg-gray-800";
            const image = document.createElement("img");
            image.src = imageUrl;
            image.alt = `${documentName} example preview`;
            image.loading = "eager";
            image.referrerPolicy = "no-referrer";
            image.className = "mx-auto max-h-[420px] w-full object-contain";
            const fallback = document.createElement("p");
            fallback.className = "hidden px-3 py-8 text-center text-sm text-gray-500 dark:text-gray-400";
            fallback.textContent = "The preview image could not be loaded. Sample details are shown below.";
            image.addEventListener("error", () => {
                image.hidden = true;
                fallback.classList.remove("hidden");
            });
            imageFrame.append(image, fallback);
            body.append(imageFrame);
        }
        if (documentName === "Participation Agreement") {
            const agreement = document.createElement("article");
            agreement.className = "mx-auto max-w-lg rounded-lg border border-gray-200 bg-white px-6 py-8 text-gray-800 shadow-inner dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100";
            const agreementTitle = document.createElement("h4");
            agreementTitle.className = "text-center text-lg font-semibold uppercase tracking-wide";
            agreementTitle.textContent = "Pilgrim Participation Agreement";
            const agreementText = document.createElement("p");
            agreementText.className = "mt-6 text-sm leading-7";
            agreementText.textContent = "I agree to follow the pilgrimage schedule and the instructions provided by the journey organizers.";
            agreement.append(agreementTitle, agreementText);
            body.append(agreement);
        }

        preview.append(body);
        container.append(preview);
    };

    window.showPilgrimToast = (message) => {
        const toast = document.getElementById("pilgrim-toast");
        document.getElementById("pilgrim-toast-message").textContent = message;
        toast.classList.remove("hidden");
        toast.classList.add("flex");
        window.setTimeout(() => {
            toast.classList.add("hidden");
            toast.classList.remove("flex");
        }, 3000);
    };
})();
