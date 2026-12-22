const $ = (id) => document.getElementById(id);
const isOpen = FARM.open && Boolean(FARM.whatsapp);
const money = (amount) => `KSh ${amount.toLocaleString("en-KE")}`;

/** Creates an element. Text is always added as text, never as HTML. */
function make(tag, properties = {}, ...children) {
    const element = Object.assign(document.createElement(tag), properties);
    element.append(...children);
    return element;
}

$("preview").hidden = isOpen;
showContactDetails();
if ($("coffees")) startShop();
if ($("tours")) startBooking();
if ($("courses")) showCourses();
if ($("contact-form")) startContactForm();

/**
 * MESSAGES
 */

/** Opens WhatsApp with the message, or shows it on the page while the farm isn't open. */
function send(message, result) {
    if (isOpen) {
        window.open(`https://wa.me/${FARM.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
        result.replaceChildren(make("p", { textContent: "WhatsApp opened with your message. Press send there to finish." }));
    } else {
        result.replaceChildren(
            make("p", { textContent: "Nothing was sent, because the farm isn't open yet. Once it is, this message will open in WhatsApp:" }),
            make("pre", { textContent: message }),
        );
    }
    result.hidden = false;
    result.focus();
}

/**
 * CONTACT DETAILS
 */

function showContactDetails() {
    const links = [
        FARM.whatsapp && ["WhatsApp", `https://wa.me/${FARM.whatsapp}`],
        FARM.phone && [FARM.phone, `tel:${FARM.phone.replace(/[^\d+]/g, "")}`],
        FARM.email && [FARM.email, `mailto:${FARM.email}`],
        FARM.map && ["Directions", FARM.map],
    ].filter(Boolean);

    document.querySelectorAll(".contact-links").forEach((list) => {
        list.replaceChildren(...links.map(([text, href]) => make("li", {}, make("a", { textContent: text, href }))));
        if (!links.length) list.append(make("li", { textContent: "Contact details will be here when the farm opens." }));
    });
    $("hours")?.replaceChildren(...FARM.hours.map(([days, times]) =>
        make("div", {}, make("dt", { textContent: days }), make("dd", { textContent: times }))));
}

/**
 * COFFEE SHOP
 */

function startShop() {
    const most = 20;
    let basket = readBasket(); // { coffee id: number of bags }

    $("coffees").replaceChildren(...FARM.coffees.map((coffee) => {
        const add = make("button", { type: "button", textContent: "Add to basket" });
        add.setAttribute("aria-label", `Add ${coffee.name} to basket`);
        add.addEventListener("click", () => {
            change(coffee.id, 1);
            $("basket-status").textContent = `${coffee.name} added. ${basket[coffee.id]} in your basket.`;
        });
        return make("li", {},
            make("img", { src: coffee.photo, alt: "", loading: "lazy" }),
            make("h3", { textContent: coffee.name }),
            make("p", { textContent: `${coffee.taste}.` }),
            make("p", { className: "quiet", textContent: `${coffee.roast}. ${coffee.beans}.` }),
            make("div", { className: "buy" }, make("strong", { textContent: money(coffee.price) }), add),
        );
    }));
    $("monthly-label").textContent = `Repeat every month and save ${FARM.monthlyDiscount}%`;
    $("monthly").addEventListener("change", showBasket);
    $("order-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const { lines, total } = summary();
        send([
            "Hello EcoFarms Meru, I'd like to order:",
            ...lines.map(({ coffee, bags }) => `${bags} x ${coffee.name} 250 g: ${money(coffee.price * bags)}`),
            `Total: ${money(total)}${$("monthly").checked ? " every month" : ""}`,
            `Name: ${$("order-name").value}`,
            `Deliver to: ${$("order-place").value}`,
        ].join("\n"), $("order-result"));
    });
    showBasket();

    function readBasket() {
        try {
            const stored = JSON.parse(localStorage.getItem("ecofarmsBasket")) || {};
            return Object.fromEntries(Object.entries(stored).filter(([id, bags]) =>
                FARM.coffees.some((coffee) => coffee.id === id) && Number.isInteger(bags) && bags > 0 && bags <= most));
        } catch {
            return {};
        }
    }

    function change(id, step) {
        const bags = Math.min(most, (basket[id] || 0) + step);
        if (bags > 0) basket[id] = bags;
        else delete basket[id];
        try {
            localStorage.setItem("ecofarmsBasket", JSON.stringify(basket));
        } catch {
            // The basket still works on this page when storage is blocked
        }
        showBasket();
    }

    function summary() {
        const lines = FARM.coffees.filter(({ id }) => basket[id]).map((coffee) => ({ coffee, bags: basket[coffee.id] }));
        const full = lines.reduce((sum, { coffee, bags }) => sum + coffee.price * bags, 0);
        return { lines, total: $("monthly").checked ? Math.round(full * (1 - FARM.monthlyDiscount / 100)) : full };
    }

    function showBasket() {
        const { lines, total } = summary();
        $("order-result").hidden = true;
        $("basket-empty").hidden = lines.length > 0;
        $("order-form").hidden = lines.length === 0;
        $("basket-total").textContent = `${money(total)}${$("monthly").checked ? " a month" : ""}`;
        const bags = lines.reduce((sum, line) => sum + line.bags, 0);
        $("basket-link").hidden = bags === 0;
        $("basket-link").textContent = `View basket: ${bags} ${bags === 1 ? "bag" : "bags"}, ${money(total)}`;
        const focused = document.activeElement?.dataset.key;
        $("basket-lines").replaceChildren(...lines.map(({ coffee, bags }) => {
            const step = (text, label, amount) => {
                const button = make("button", { type: "button", textContent: text });
                button.setAttribute("aria-label", `${label} ${coffee.name}`);
                button.dataset.key = `${coffee.id}${amount}`;
                button.addEventListener("click", () => change(coffee.id, amount));
                return button;
            };
            return make("li", {},
                make("span", { textContent: coffee.name }),
                make("span", { className: "steps" }, step("−", "Remove one", -1), make("b", { textContent: bags }), step("+", "Add one", 1)),
            );
        }));
        // The buttons were just rebuilt, so keep keyboard users where they were
        if (focused) document.querySelector(`[data-key="${focused}"]`)?.focus();
    }
}

/**
 * TOUR BOOKING
 */

function startBooking() {
    const chosen = () => FARM.tours.find(({ id }) => id === $("tour").value);

    $("tours").replaceChildren(...FARM.tours.map((tour) => {
        const book = make("a", { href: "#book", className: "button", textContent: "Choose this tour" });
        book.setAttribute("aria-label", `Choose ${tour.name}`);
        book.addEventListener("click", () => {
            $("tour").value = tour.id;
            showTimes();
        });
        const price = tour.group
            ? `${money(tour.group)} for up to ${tour.groupSize}, then ${money(tour.extra)} each`
            : `${money(tour.adult)} per adult, ${money(tour.child)} per child`;
        return make("li", {},
            make("img", { src: tour.photo, alt: "", loading: "lazy" }),
            make("h3", { textContent: tour.name }),
            make("p", { className: "quiet", textContent: tour.length }),
            make("ul", {}, ...tour.includes.map((item) => make("li", { textContent: item }))),
            make("strong", { textContent: price }),
            book,
        );
    }));

    $("tour").replaceChildren(...FARM.tours.map(({ id, name }) => make("option", { value: id, textContent: name })));
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    // Built from local parts, because toISOString can give yesterday's date in Kenya
    $("date").min = [tomorrow.getFullYear(), tomorrow.getMonth() + 1, tomorrow.getDate()]
        .map((part) => String(part).padStart(2, "0")).join("-");

    $("tour").addEventListener("change", showTimes);
    for (const id of ["adults", "children"]) $(id).addEventListener("input", showTotal);
    $("date").addEventListener("input", checkDate);
    $("booking-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const tour = chosen();
        const date = new Date(`${$("date").value}T00:00`)
            .toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        send([
            "Hello EcoFarms Meru, I'd like to book a visit:",
            `${tour.name}, ${date} at ${$("time").value}`,
            `${$("adults").value} adults, ${$("children").value} children aged 6 to 12`,
            `Total: ${money(total())}`,
            `Name: ${$("booking-name").value}`,
            $("requests").value.trim() && `Requests: ${$("requests").value.trim()}`,
        ].filter(Boolean).join("\n"), $("booking-result"));
    });
    showTimes();

    function showTimes() {
        $("time").replaceChildren(...chosen().times.map((time) => make("option", { textContent: time })));
        showTotal();
    }

    function checkDate() {
        const day = new Date(`${$("date").value}T00:00`).getDay();
        $("date").setCustomValidity(FARM.closedDays.includes(day) ? "The farm is closed that day. Choose another date." : "");
    }

    function total() {
        const tour = chosen();
        const adults = Number($("adults").value);
        const children = Number($("children").value);
        if (tour.group) return tour.group + Math.max(0, adults + children - tour.groupSize) * tour.extra;
        return adults * tour.adult + children * tour.child;
    }

    function showTotal() {
        const tour = chosen();
        const people = Number($("adults").value) + Number($("children").value);
        $("adults").setCustomValidity(people > tour.most ? `This tour takes up to ${tour.most} people.` : "");
        $("booking-total").textContent = money(total());
        $("booking-result").hidden = true;
    }
}

/**
 * COURSES AND CONTACT
 */

function showCourses() {
    $("courses").replaceChildren(...FARM.courses.map((course) => {
        const ask = make("a", { href: `contact.html?about=${encodeURIComponent(course.name)}`, textContent: "Ask about this" });
        ask.setAttribute("aria-label", `Ask about ${course.name}`);
        return make("li", {},
            make("div", {},
                make("h3", { textContent: course.name }),
                make("p", {}, make("strong", { textContent: course.price })),
                make("p", { className: "quiet", textContent: course.length }),
            ),
            make("div", {},
                make("p", { textContent: course.text }),
                make("ul", {}, ...course.topics.map((topic) => make("li", { textContent: topic }))),
                ask,
            ),
        );
    }));
}

function startContactForm() {
    const topics = ["Coffee orders", "Farm tours", ...FARM.courses.map(({ name }) => name), "Volunteering or internships", "Something else"];
    $("topic").replaceChildren(...topics.map((topic) => make("option", { textContent: topic })));
    const about = new URLSearchParams(window.location.search).get("about");
    if (topics.includes(about)) $("topic").value = about;

    $("contact-form").addEventListener("submit", (event) => {
        event.preventDefault();
        send([
            `Hello EcoFarms Meru, I have a question about: ${$("topic").value}`,
            $("message").value.trim(),
            `Name: ${$("contact-name").value}`,
        ].join("\n"), $("contact-result"));
    });
}
