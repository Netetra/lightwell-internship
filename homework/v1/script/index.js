"use strict";

/* ユーティリティ */

function generate_id() {
    return Date.now().toString() + Math.random().toString();
}

function intersection(a1, a2) {
    return [...a1].filter(e => a2.includes(e));
}

/* 型定義 */

class Product {
    constructor(name) {
        this.id = generate_id();
        this.name = name;
    }
};

class Location {
    constructor(name) {
        this.id = generate_id();
        this.name = name;
    }
};

class Record {
    constructor(product_id, location_id, amount) {
        this.id = generate_id();
        this.product_id = product_id;
        this.location_id = location_id;
        this.amount = amount;
    }
    get_product() {
        return products.find((p) => p.id === this.product_id);
    }
    get_location() {
        return locations.find((l) => l.id === this.location_id);
    }
    get_amount() {
        return this.amount;
    }
    add_amount(amount) {
        this.amount += amount;
    }
    sub_amount(amount) {
        this.amount -= amount;
    }
};

class Records {
    constructor(records) {
        this.records = records;
    }
    get_by_id(id) {
        return this.records.find(r => r.id === id)
    }
    get_by_location(location_id) {
        return new Records(this.records.filter(r => r.location_id == location_id));
    }
    get_by_product(product_id) {
        return new Records(this.records.filter(r => r.product_id == product_id));
    }
    get_by_location_and_product(location_id, product_id) {
        return intersection(this.get_by_location(location_id).records, this.get_by_product(product_id).records)[0];
    }
    search_by_contains_keyword(keyword) {
        return new Records(this.records.filter(r => products.find(p => p.id === r.product_id).name.includes(keyword)));
    }
    merge_by_product() {
        let result = [];

        this.records.forEach((r1) => {
            const record = result.find((r2) => r2.product_id === r1.product_id);

            if (record === undefined) {
                result.push(new Record(r1.product_id, r1.location_id, r1.amount));
            } else {
                record.add_amount(r1.get_amount());
            }
        });

        return new Records(result);
    }
}

/* グローバル変数 */

let selected_record_id = undefined;
const NATIONWIDE_WORD = "全国";

/* テストデータ生成 */

function generate_records(products, locations) {
    let raw_records = []

    products.forEach((p) => {
        locations.forEach((l) => {
            raw_records.push(new Record(p.id, l.id, Math.abs(Math.round(Math.random() * 1000))));
        });
    })

    return new Records(raw_records);
}

const products = [
    "讃岐うどん",
    "阿波踊り饅頭",
    "木頭柚子",
    "蜜柑",
    "道後温泉まんじゅう",
    "かつおのたたき",
    "今治タオル",
    "オリーブオイル",
    "阿波牛",
    "徳島ラーメン",
    "松山あげ",
    "ぽんかん",
    "温州みかん",
    "紅マドンナ",
    "すだち",
    "レモン",
    "グレープフルーツ",
    "きんかん",
    "はっさく",
    "かぼす",
    "かんぺい",
    "はるみ",
].map((n) => new Product(n));

const locations = ["愛媛", "高知", "徳島", "香川"].map((n) => new Location(n));

let records = generate_records(products, locations);

/* 各要素への参照 */

const product_name_list = document.getElementById("products-name");

const table_body = document.getElementById("table-body");
const location_select = document.getElementById("location");
const search_input = document.getElementById("search");

const modal_menu = document.getElementById("modal-menu");
const modal_menu_body = document.getElementById("modal-menu-body");

const receiving_button = document.getElementById("receiving");
const shiping_button = document.getElementById("shiping");
const move_button = document.getElementById("move");

const receiving_modal = document.getElementById("modal-receiving");
const receiving_location_name = document.getElementById("receiving-location-name");
const receiving_product_name = document.getElementById("receiving-product-name");
const receiving_amount = document.getElementById("receiving-amount");
const receiving_ok_button = document.getElementById("receiving-ok-button");
const receiving_cancel_button = document.getElementById("receiving-cancel-button");

const shiping_modal = document.getElementById("modal-shiping");
const shiping_location_name = document.getElementById("shiping-location-name");
const shiping_product_name = document.getElementById("shiping-product-name");
const shiping_amount = document.getElementById("shiping-amount");
const shiping_ok_button = document.getElementById("shiping-ok-button");
const shiping_cancel_button = document.getElementById("shiping-cancel-button");

const move_modal = document.getElementById("modal-move");
const move_from = document.getElementById("move-from");
const move_to = document.getElementById("move-to");
const move_product_name = document.getElementById("move-product-name");
const move_amount = document.getElementById("move-amount");
const move_ok_button = document.getElementById("move-ok-button");
const move_cancel_button = document.getElementById("move-cancel-button");

const test_button = document.getElementById("test");

/* DOM操作 */

function register_location() {
    locations.innerHTML = "";
    locations.forEach((l) => {
        location_select.appendChild(document.createElement("option")).textContent = l.name;
    })
    location_select.appendChild(document.createElement("option")).textContent = NATIONWIDE_WORD;
}

function register_product() {
    product_name_list.innerHTML = "";
    products.forEach((p) => {
        const option = document.createElement("option");
        option.value = p.name;
        product_name_list.appendChild(option);
    });
}

function apply_result() {
    const location_name = location_select.value
    const keywords = search_input.value.split(" ");
    let result = [];

    if (location_name !== NATIONWIDE_WORD) {
        const location_id = locations.find(l => l.name === location_name).id;
        // result = records.search_by_location_and_keyword(location_id, keywords);
        result = records.get_by_location(location_id);
        keywords.forEach((k) => {
            result = result.search_by_contains_keyword(k);
        });
        
    } else {
        const merged_product = records.merge_by_product();
        let filtered_by_keyword = [];
        keywords.forEach((k) => {
            filtered_by_keyword.push(merged_product.search_by_contains_keyword(k).records)
        });
        result = new Records(filtered_by_keyword.reduce(
            (acc, current) => intersection(acc, current),
            filtered_by_keyword[0],
        ));
    }

    update_result(result);
}

function update_result(result) {
    table_body.innerHTML = "";
    result.records.forEach((r) => {
        const tr = table_body.appendChild(document.createElement("tr"));
        tr.dataset.recordId = r.id;

        if (location_select.value !== NATIONWIDE_WORD) {
            tr.classList.add("focus-tr");
        }

        const product_name = tr.appendChild(document.createElement("td"));
        product_name.textContent = products.find(p => p.id === r.product_id).name;

        const amount = tr.appendChild(document.createElement("td"));
        amount.classList.add("numeric-column");
        amount.textContent = r.amount;
    });
}

function open_modal(element) {
    element.classList.add("modal-show");
}

function close_modal(element) {
    element.classList.remove("modal-show");
}

function set_menu_offset(x, y) {
    modal_menu_body.style.top = `${y}px`;
    modal_menu_body.style.left = `${x}px`;
}

function init_receiving_modal(location_name, product_name, amount) {
    receiving_location_name.value = location_name;
    receiving_product_name.value = product_name;
    receiving_amount.value = amount;
}

function init_shiping_modal(location_name, product_name, amount) {
    shiping_location_name.value = location_name;
    shiping_product_name.value = product_name;
    shiping_amount.value = amount;
}

function init_move_modal(from, to, product_name, amount) {
    move_from.value = from;
    move_to.value = to;
    move_product_name.value = product_name;
    move_amount.value = amount;
}

function receiving_validation(product_name, amount, location_name) {
    if (products.find((p) => p.name === product_name) === undefined) {
        return "指定された名前の品目が見つからない";
    }

    if (amount <= 0) {
        return "0以下";
    }

    const location = locations.find((l) => l.name === location_name);
    if (location === undefined) {
        return "指定された場所が見つからない";
    }

    return "OK";
}

function shiping_validation(product_name, amount, location_name) {
    const product = products.find((p) => p.name === product_name);
    const location = locations.find((l) => l.name === location_name);
    if (product === undefined) {
        return "指定された名前の品目が見つからない";
    }

    if (location === undefined) {
        return "指定された場所が見つからない";
    }

    if (amount <= 0) {
        return "0以下";
    }

    const record = records.get_by_location_and_product(location.id, product.id);
    if (amount > record.amount) {
        return "指定された個数が在庫より多い";
    }

    return "OK";
}

function move_validation(product_name, amount, move_from_name, move_to_name) {
    const product = products.find((p) => p.name === product_name);
    const move_from_location = locations.find((l) => l.name === move_from_name);
    const move_to_location = locations.find((l) => l.name === move_to_name);
    if (product === undefined) {
        return "指定された名前の品目が見つからない";
    }

    if (move_from_location === undefined || move_to_location === undefined) {
        return "指定された場所が見つからない";
    }

    if (amount <= 0) {
        return "0以下";
    }

    const record = records.get_by_location_and_product(move_from_location.id, product.id);
    if (amount > record.amount) {
        return "指定された個数が在庫より多い";
    }

    return "OK";
}

/* メイン画面のイベントリスナ */

search_input.addEventListener("input", apply_result);

location_select.addEventListener("change", apply_result);

table_body.addEventListener("click", (e) => {
    if (location_select.value === NATIONWIDE_WORD) {
        return;
    }

    const record_id = e.target.parentElement.dataset.recordId;
    if (record_id === undefined) { return; }
    selected_record_id = record_id;

    set_menu_offset(e.pageX, e.pageY);
    open_modal(modal_menu);
});

modal_menu.addEventListener("click", () => {
    selected_record_id = undefined;
    close_modal(modal_menu);
});

modal_menu_body.addEventListener("click", (e) => {
    // 親に伝播してメニューが閉じるのを防ぐ
    e.stopPropagation();
});

/* メニューのボタンのイベントリスナ */

receiving_button.addEventListener("click", () => {
    close_modal(modal_menu);
    if (selected_record_id === undefined) { return; }
    
    const record = records.get_by_id(selected_record_id);
    init_receiving_modal(location_select.value, record.get_product().name, undefined);
    open_modal(receiving_modal);
});

shiping_button.addEventListener("click", () => {
    close_modal(modal_menu);
    if (selected_record_id === undefined) { return; }
    
    const record = records.get_by_id(selected_record_id);
    init_shiping_modal(location_select.value, record.get_product().name, undefined);
    open_modal(shiping_modal);
});

move_button.addEventListener("click", () => {
    close_modal(modal_menu);
    if (selected_record_id === undefined) { return; }
    
    const record = records.get_by_id(selected_record_id);
    init_move_modal(record.get_location().name, "", record.get_product().name, undefined);
    open_modal(move_modal);
});

/* 入庫操作のモーダルのイベントリスナ */

receiving_ok_button.addEventListener("click", () => {
    const product_name = receiving_product_name.value;
    const amount = parseInt(receiving_amount.value);
    const location_name = location_select.value;
    const result = receiving_validation(product_name, amount, location_name);
    if (result !== "OK") {
        return;
    }

    const product = products.find((p) => p.name === product_name);
    const location = locations.find((l) => l.name === location_name);
    const record = records.get_by_location_and_product(location.id, product.id);

    record.add_amount(amount);

    selected_record_id = undefined;
    apply_result();
    close_modal(receiving_modal);
});

receiving_cancel_button.addEventListener("click", () => {
    selected_record_id = undefined;
    close_modal(receiving_modal);
});

/* 出庫操作のモーダルのイベントリスナ */

shiping_ok_button.addEventListener("click", () => {
    const product_name = shiping_product_name.value;
    const amount = parseInt(shiping_amount.value);
    const location_name = location_select.value;
    const result = shiping_validation(product_name, amount, location_name);

    if (result !== "OK") {
        return;
    }

    const product = products.find((p) => p.name === product_name);
    const location = locations.find((l) => l.name === location_name);
    const record = records.get_by_location_and_product(location.id, product.id);
    
    record.sub_amount(amount);

    selected_record_id = undefined;
    apply_result();
    close_modal(shiping_modal);
});

shiping_cancel_button.addEventListener("click", () => {
    selected_record_id = undefined;
    close_modal(shiping_modal);
});

/* 在庫移動操作のモーダルのイベントリスナ */

move_ok_button.addEventListener("click", () => {
    const product_name = move_product_name.value;
    const amount = parseInt(move_amount.value);
    const move_from_name = move_from.value;
    const move_to_name = move_to.value;
    const result = move_validation(product_name, amount, move_from_name, move_to_name);

    if (result !== "OK") {
        return;
    }

    const product = products.find((p) => p.name === product_name);
    const location_from = locations.find((l) => l.name === move_from_name);
    const location_to = locations.find((l) => l.name === move_to_name);
    const record_from = records.get_by_location_and_product(location_from.id, product.id);
    const record_to = records.get_by_location_and_product(location_to.id, product.id);

    record_from.sub_amount(amount);
    record_to.add_amount(amount);

    selected_record_id = undefined;
    apply_result();
    close_modal(move_modal);
});

move_cancel_button.addEventListener("click", () => {
    selected_record_id = undefined;
    close_modal(move_modal);
})

/* 初期化処理 */

function init() {
    register_location();
    register_product();

    apply_result();
}

init();