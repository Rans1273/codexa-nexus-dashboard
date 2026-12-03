document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const currentDate = document.getElementById("currentDate");
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");
    const createModal = document.getElementById("createModal");
    const createButton = document.getElementById("createButton");
    const closeModal = document.getElementById("closeModal");
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const searchInput = document.getElementById("searchInput");
    const revenuePeriod = document.getElementById("revenuePeriod");
    const revenueTotal = document.getElementById("revenueTotal");
    const chartLabels = document.getElementById("chartLabels");
    const transactionTable = document.getElementById("transactionTable");

    // Current Date
    if (currentDate) {
        const today = new Date();

        currentDate.textContent = today.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        }).toUpperCase();
    }

    // Toast Notification
    let toastTimeout;

    function showToast(message) {
        if (!toast || !toastMessage) return;

        toastMessage.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    // Sidebar Navigation
    
    // Sidebar Navigation
    const navItems = document.querySelectorAll(".nav-item");

    // Detect current page
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    navItems.forEach((item) => {
        const href = item.getAttribute("href");

        // Set active navigation based on current page
        if (href && href !== "#") {
            const linkPage = href.split("/").pop();

            item.classList.toggle("active", linkPage === currentPage);
        }

        item.addEventListener("click", (event) => {
            // Prevent navigation only for unavailable pages
            if (!href || href === "#") {
                event.preventDefault();

                const pageName = item.querySelector("span:nth-child(2)")?.textContent.trim();

                if (pageName) {
                    showToast(`${pageName} page is coming soon.`);
                }

                return;
            }

            // Allow normal HTML navigation
            if (window.innerWidth <= 850) {
                sidebar?.classList.remove("open");
            }
        });
    });


    // Mobile Sidebar Toggle
    menuToggle?.addEventListener("click", () => {
        sidebar?.classList.toggle("open");
    });

    // Create Modal
    function openModal() {
        createModal?.classList.add("open");
    }

    function hideModal() {
        createModal?.classList.remove("open");
    }

    createButton?.addEventListener("click", openModal);
    closeModal?.addEventListener("click", hideModal);

    createModal?.addEventListener("click", (event) => {
        if (event.target === createModal) {
            hideModal();
        }
    });

    // Create Options
    document.querySelectorAll(".create-option").forEach((option) => {
        option.addEventListener("click", () => {
            const type = option.dataset.create;

            hideModal();
            showToast(`New ${type.toLowerCase()} creation started.`);
        });
    });

    // Keyboard Shortcuts
    document.addEventListener("keydown", (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            searchInput?.focus();
        }

        if (event.key === "Escape") {
            hideModal();
            sidebar?.classList.remove("open");
        }
    });

    // Revenue Chart Period
    const revenueData = {
        week: {
            total: "$12,840.00",
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        },
        month: {
            total: "$48,294.00",
            labels: ["01", "05", "10", "15", "20", "25", "30"]
        },
        year: {
            total: "$524,890.00",
            labels: ["Jan", "Mar", "May", "Jul", "Sep", "Nov", "Dec"]
        }
    };

    revenuePeriod?.addEventListener("change", () => {
        const selectedPeriod = revenuePeriod.value;
        const data = revenueData[selectedPeriod];

        if (!data) return;

        revenueTotal.textContent = data.total;

        chartLabels.innerHTML = data.labels
            .map((label) => `<span>${label}</span>`)
            .join("");

        showToast(`Revenue overview updated to ${revenuePeriod.options[revenuePeriod.selectedIndex].text}.`);
    });

    // Transaction Search
    searchInput?.addEventListener("input", () => {
        const keyword = searchInput.value.toLowerCase().trim();
        const rows = transactionTable?.querySelectorAll("tr") || [];

        let visibleCount = 0;

        rows.forEach((row) => {
            const matches = row.textContent.toLowerCase().includes(keyword);

            row.style.display = matches ? "" : "none";

            if (matches) visibleCount++;
        });

        if (keyword && visibleCount === 0) {
            showToast("No matching transactions found.");
        }
    });

    // Export Transactions to CSV
    document.getElementById("exportButton")?.addEventListener("click", () => {
        const rows = transactionTable?.querySelectorAll("tr") || [];

        const headers = [
            "Customer",
            "Order ID",
            "Date",
            "Amount",
            "Status"
        ];

        const csvRows = [headers.join(",")];

        rows.forEach((row) => {
            if (row.style.display === "none") return;

            const cells = Array.from(row.querySelectorAll("td")).map((cell) => {
                return `"${cell.textContent.trim().replace(/"/g, '""')}"`;
            });

            csvRows.push(cells.join(","));
        });

        const csvContent = csvRows.join("\n");
        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "codexa-transactions.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        showToast("Transactions exported successfully.");
    });

    // View All Transactions
    document.getElementById("viewAllButton")?.addEventListener("click", () => {
        showToast("All transactions are currently displayed in this demo.");
    });

    // Upgrade Plan
    document.getElementById("upgradeButton")?.addEventListener("click", () => {
        showToast("Plan selection will be available soon.");
    });

    // Notifications
    document.getElementById("notificationButton")?.addEventListener("click", () => {
        showToast("You're all caught up. No new notifications.");
    });

    // Help Center
    document.getElementById("helpButton")?.addEventListener("click", () => {
        showToast("Help Center is coming soon.");
    });

    // Profile Menu
    document.querySelector(".profile-menu")?.addEventListener("click", () => {
        showToast("Profile settings are coming soon.");
    });

    // More Options
    document.querySelectorAll(".more-button").forEach((button) => {
        button.addEventListener("click", () => {
            showToast("More options will be available soon.");
        });
    });

    // Footer Links
    document.querySelectorAll(".footer a").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            showToast(`${link.textContent.trim()} page is coming soon.`);
        });
    });

    // Initial State
    console.log("Codexa Nexus Dashboard initialized successfully.");
});