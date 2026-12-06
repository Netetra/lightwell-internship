"use strict";

function intersection(a1, a2) {
    return [...a1].filter(e => a2.includes(e));
}

const RepositoryError = {
    RecordNotFound: new Error("record is not found.")
};

const ServiceError = {
    RepositoryNotFound: new Error("repository is not found."),
    AmountTooBig: new Error("amount too big"),
    AmountTooSmall: new Error("amount too small"),
    FromToSame: new Error("destination and origin are the same")
};

class Id {
    /**
    * @param {string} raw_id
    */
    constructor(raw_id) {
        this.raw_id = raw_id;
    }

    /**
    * @param {Id} id
    * @returns {boolean}
    */
    is_equal(id) {
        return this.raw_id === id.raw_id;
    }

    /**
    * @returns {Id}
    */
    static generate() {
        const raw_id = Date.now().toString() + Math.random().toString();
        return new Id(raw_id);
    }
};

class LocationRecord {
    /**
     * @param {Id} location_id 
     * @param {string} name 
     */
    constructor(location_id, name) {
        this.id = location_id;
        this.name = name;
    }
};

class LocationRepository {
    /**
     * @param {LocationRecord[]} database 
     */
    constructor(database) {
        this.database = database;
    }

    /**
     * @param {Id} location_id 
     * @param {string} name 
     */
    register(location_id, name) {
        this.database.push(new LocationRecord(location_id, name));
    }

    /**
     * @param {Id} location_id
     * @throws レコードが見つからない場合エラーを投げます
     * @returns {LocationRecord}
     */
    find_by_id(location_id) {
        const record = this.database.find((r) => r.id.is_equal(location_id));
        if (record === undefined) {
            throw RepositoryError.RecordNotFound;
        }
        return record;
    }

    /**
     * @returns {LocationRecord[]}
     */
    all() {
        return this.database;
    }

    /**
     * @param {Id} location_id 
     * @param {string} name 
     */
    update(location_id, name) {
        let record = this.find_by_id(location_id);
        record.name = name;
    }

    /**
     * @param {Id} location_id
     */
    delete(location_id) {
        const _ = this.find_by_id(location_id);
        this.database = this.database.filter((r) => !r.id.is_equal(location_id));
    }

    /**
     * @param {string} json
     * @returns {LocationRepository} 
     */
    static import_json(json) {
        return new LocationRepository(JSON.parse(json).database.map((e) => new LocationRecord(new Id(e.id.raw_id), e.name)));
    }
};

class CategoryRecord {
    /**
     * @param {Id} category_id 
     * @param {string} name 
     */
    constructor(category_id, name) {
        this.id = category_id;
        this.name = name;
    }
};

class CategoryRepository {
    /**
     * @param {CategoryRecord[]} database 
     */
    constructor(database) {
        this.database = database;
    }

    /**
     * @param {Id} category_id 
     * @param {string} name 
     */
    register(category_id, name) {
        this.database.push(new CategoryRecord(category_id, name));
    }

    /**
     * @param {Id} category_id
     * @throws レコードが見つからない場合エラーを投げます
     * @returns {CategoryRecord}
     */
    find_by_id(category_id) {
        const record = this.database.find((r) => r.id.is_equal(category_id));
        if (record === undefined) {
            throw RepositoryError.RecordNotFound;
        }
        return record;
    }

    /**
     * @param {string} name 
     * @returns {CategoryRecord}
     */
    find_by_name(name) {
        const record = this.database.find((r) => r.name === name);
        if (record === undefined) {
            throw RepositoryError.RecordNotFound;
        }
        return record;
    }

    /**
     * @returns {CategoryRecord[]}
     */
    all() {
        return this.database;
    }

    /**
     * @param {Id} category_id 
     * @param {string} name 
     */
    update(category_id, name) {
        let record = this.find_by_id(category_id);
        record.name = name;
    }

    /**
     * @param {Id} category_id
     */
    delete(category_id) {
        const _ = this.find_by_id(category_id);
        this.database = this.database.filter((r) => !r.id.is_equal(category_id));
    }

    /**
     * @param {string} json 
     * @returns {CategoryRepository}
     */
    static import_json(json) {
        return new CategoryRepository(JSON.parse(json).database.map((e) => new CategoryRecord(new Id(e.id.raw_id), e.name)));
    }
};

class ProductRecord {
    /**
     * @param {Id} product_id 
     * @param {string} name
     * @param {string} ruby
     * @param {Id[]} category_ids
     * @param {string} url
     */
    constructor(product_id, name, ruby, category_ids, url) {
        this.id = product_id;
        this.name = name;
        this.ruby = ruby;
        this.category_ids = category_ids;
        this.url = url;
    }
};

class ProductRepository {
    /**
     * @param {ProductRecord[]} database 
     */
    constructor(database) {
        this.database = database;
    }

    /**
     * @param {Id} product_id 
     * @param {string} name 
     * @param {string} ruby
     * @param {Id[]} category_ids
     * @param {string} url
     */
    register(product_id, name, ruby, category_ids, url) {
        this.database.push(new ProductRecord(product_id, name, ruby, category_ids, url));
    }

    /**
     * @param {Id} product_id
     * @throws レコードが見つからない場合エラーを投げます
     * @returns {ProductRecord}
     */
    find_by_id(product_id) {
        const record = this.database.find((r) => r.id.is_equal(product_id));
        if (record === undefined) {
            throw RepositoryError.RecordNotFound;
        }
        return record;
    }

    /**
     * @param {string} name 
     * @returns {ProductRecord}
     */
    find_by_name(name) {
        const record = this.database.find((r) => r.name === name);
        if (record === undefined) {
            throw RepositoryError.RecordNotFound;
        }
        return record;
    }

    /**
     * @param {string} ruby
     * @returns {ProductRecord}
     */
    find_by_ruby(ruby) {
        const record = this.database.find((r) => r.ruby === ruby);
        if (record === undefined) {
            throw RepositoryError.RecordNotFound;
        }
        return record;
    }

    /**
     * @param {Id} category_id 
     * @returns {ProductRecord[]}
     */
    find_by_category(category_id) {
        return this.database.filter(
            (r) => r.category_ids.find((c) => c.is_equal(category_id)) !== undefined
        );
    }

    /**
     * @returns {ProductRecord[]}
     */
    all() {
        return this.database;
    }

    /**
     * @param {Id} product_id 
     * @param {string} name 
     */
    update(product_id, name) {
        let record = this.find_by_id(product_id);
        record.name = name;
    }

    /**
     * @param {Id} product_id
     */
    delete(product_id) {
        const _ = this.find_by_id(product_id);
        this.database = this.database.filter((r) => !r.id.is_equal(product_id));
    }

    /**
     * @param {string} json 
     */
    static import_json(json) {
        return new ProductRepository(JSON.parse(json).database.map((e1) => new ProductRecord(
            new Id(e1.id.raw_id),
            e1.name,
            e1.ruby,
            e1.category_ids.map((e2) => new Id(e2.raw_id)),
            e1.url
        )));
    }
};

class HistoryRecord {
    /**
     * @param {Id} location_id
     * @param {Id} product_id
     * @param {number} amount 
     * @param {number} date 
     */
    constructor(location_id, product_id, amount, date) {
        this.location_id = location_id;
        this.product_id = product_id;
        this.amount = amount,
        this.date = date;
    }
};

class HistoryRepository {
    /**
     * @param {HistoryRecord[]} database 
     */
    constructor(database) {
        this.database = database;
    }

    /**
     * @param {Id} location_id 
     * @param {Id} product_id 
     * @param {number} amount 
     * @param {number} date 
     */
    register(location_id, product_id, amount, date) {
        this.database.push(new HistoryRecord(location_id, product_id, amount, date));
    }
    /**
     * @param {Id} location_id 
     * @param {Id} product_id 
     * @returns {HistoryRecord[]}
     */
    find_by_location_product(location_id, product_id) {
        return this.database.filter(
            (r) => r.location_id.is_equal(location_id) && r.product_id.is_equal(product_id)
        );
    }

    /**
     * @param {string} json 
     * @returns {HistoryRepository}
     */
    static import_json(json) {
        const object = JSON.parse(json);
        return new HistoryRepository(
            object.database.map((e) =>
                new HistoryRecord(
                    new Id(e.location_id.raw_id),
                    new Id(e.product_id.raw_id),
                    parseInt(e.amount),
                    parseInt(e.date)
                )
            )
        );
    }
};

class StockRecord {
    /**
     * @param {Id} product_id
     * @param {number} amount
     */
    constructor(product_id, amount) {
        this.product_id = product_id;
        this.amount = amount;
    }

    /**
     * @returns {StockRecord}
     */
    clone() {
        return new StockRecord(this.product_id, this.amount);
    }
};

class StockRepository {
    /**
     * @param {Id} location_id
     * @param {StockRecord[]} database
     */
    constructor(location_id, database) {
        this.location_id = location_id;
        this.database = database;
    }

    /**
     * @param {Id} product_id
     * @param {number} amount
     */
    register(product_id, amount) {
        this.database.push(new StockRecord(product_id, amount));
    }

    /**
     * @param {Id} product_id
     * @throws レコードが見つからない場合エラーを投げます
     * @returns {StockRecord}
     */
    find_by_product(product_id) {
        const record = this.database.find((r) => r.product_id.is_equal(product_id));
        if (record === undefined) {
            throw RepositoryError.RecordNotFound;
        }
        return record;
    }

    /**
     * @returns {StockRecord[]}
     */
    all() {
        return this.database;
    }

    /**
     * @param {Id} product_id
     * @param {number} amount 
     */
    update(product_id, amount) {
        let record = this.find_by_product(product_id);
        record.amount = amount;
    }

    /**
     * @param {Id} product_id
     */
    delete(product_id) {
        const _ = this.find_by_id(stock_id);
        this.database = this.database.filter((r) => !r.product_id.is_equal(product_id));
    }

    /**
     * @param {string} json 
     * @returns {StockRepository}
     */
    static import_json(json) {
        const object = JSON.parse(json);
        return new StockRepository(
            new Id(object.location_id.raw_id),
            object.database.map((e) =>
                new StockRecord(new Id(e.product_id.raw_id), parseInt(e.amount))
            )
        );
    }
};

class StockService {
    /**
     * @param {LocationRepository} location_repo
     * @param {ProductRepository} product_repo
     * @param {StockRepository[]} stock_repos
     * @param {HistoryRepository} history_repo
     */
    constructor(location_repo, category_repo, product_repo, stock_repos, history_repo) {
        this.location_repo = location_repo;
        this.category_repo = category_repo;
        this.product_repo = product_repo;
        this.stock_repos = stock_repos;
        this.history_repo = history_repo;
    }

    /**
     * @param {Id} location_id
     * @returns {StockRepository}
     */
    __find_repo_by_id(location_id) {
        const repo = this.stock_repos.find((repo) => repo.location_id.is_equal(location_id));
        if (repo === undefined)  {
            throw ServiceError.RepositoryNotFound;
        }
        return repo;
    }

    /**
     * @param {Id} location_id 
     * @param {Id} product_id 
     * @returns {StockRecord}
     */
    find_by_location_and_product(location_id, product_id) {
        const repo = this.__find_repo_by_id(location_id);
        return repo.find_by_product(product_id);
    }

    /**
     * @returns {LocationRecord[]}
     */
    get_locations() {
        return this.location_repo.all();
    }

    /**
     * @returns {CategoryRecord[]}
     */
    get_categories() {
        return this.category_repo.all();
    }

    /**
     * @param {Id} product_id 
     * @returns {ProductRecord}
     */
    find_product_by_id(product_id) {
        return this.product_repo.find_by_id(product_id);
    }

    /**
     * @param {string} name 
     * @returns {ProductRecord}
     */
    find_product_by_name(name) {
        return this.product_repo.find_by_name(name);
    }

    /**
     * @param {string} ruby
     * @returns {ProductRecord}
     */
    find_product_by_ruby(ruby) {
        return this.product_repo.find_by_ruby(ruby);
    }

    /**
     * 
     * @param {Id} location_id 
     * @param {string} product_name 
     * @param {string} product_ruby 
     * @param {number} amount 
     * @param {Id[]} category_ids 
     * @param {string} url 
     */
    register(location_id, product_name, product_ruby, amount, category_ids, url) {
        const repo = this.__find_repo_by_id(location_id);
        this.product_repo.register(Id.generate(), product_name, product_ruby, category_ids, url);
        const product = this.product_repo.find_by_name(product_name);
        repo.register(product.id, amount);
        this.history_repo.register(location_id, product.id, amount, Date.now());
    }

    /**
     * 入庫処理
     * @param {Id} location_id
     * @param {Id} product_id
     * @param {number} amount
     */
    receiving(location_id, product_id, amount) {
        const repo = this.__find_repo_by_id(location_id);
        const record = repo.find_by_product(product_id);

        if (amount < 0) {
            throw ServiceError.AmountTooSmall;
        }

        repo.update(record.product_id, record.amount + amount);
        this.history_repo.register(location_id, product_id, record.amount, Date.now());
    }

    /**
     * 出庫処理
     * @param {Id} location_id
     * @param {Id} product_id
     * @param {number} amount
    */
    shipping(location_id, product_id, amount) {
        const repo = this.__find_repo_by_id(location_id);
        const record = repo.find_by_product(product_id);

        if (amount < 0) {
            throw ServiceError.AmountTooSmall;
        }

        if (amount > record.amount) {
            throw ServiceError.AmountTooBig;
        }

        repo.update(record.product_id, record.amount - amount);
        this.history_repo.register(location_id, product_id, record.amount, Date.now());
    }

    /**
     * 在庫移動処理
     * @param {Id} from_location_id
     * @param {Id} to_location_id
     * @param {Id} product_id
     * @param {number} amount
     */
    transfer(from_location_id, to_location_id, product_id, amount) {
        this.shipping(from_location_id, product_id, amount);
        try {
            const _ = this.find_by_location_and_product(to_location_id, product_id);
        } catch (e) {
            if (e === RepositoryError.RecordNotFound) {
                this.__find_repo_by_id(to_location_id).register(product_id, 0);
            } else {
                throw e;
            }
        }
        
        this.receiving(to_location_id, product_id, amount);
    }

    /**
     * 支社在庫取得
     * @param {Id} location_id
     * @returns {StockRecord[]}
     */
    get_local_stock(location_id) {
        const repo = this.__find_repo_by_id(location_id);
        return repo.all();
    }

    /**
     * 全社在庫統計取得
     * @returns {StockRecord[]}
     */
    get_nationwide_stock() {
        let result = [];
        this.stock_repos.forEach((repo) => {
            repo.all().forEach((r1) => {
                let is_found = false;
                result.forEach((r2) => {
                    if (is_found) {
                        return;
                    }

                    if (r1.product_id.is_equal(r2.product_id)) {
                        is_found = true;
                        r2.amount += r1.amount;
                    }
                });

                if (!is_found) {
                    // NOTE: 元データの参照を入れると合計値の計算時に元データが改変されるのでコピーをpush
                    result.push(r1.clone());
                }
            });
        });

        return result;
    }

    /**
     * キーワードでの絞り込み
     * @param {StockRecord[]} records 
     * @param {string[]} keywords 
     * @returns {StockRecord[]}
     */
    filter_by_keywords(records, keywords) {
        let result = records;
        keywords.forEach((k) => {
            let temp = [];
            records.forEach((r) => {
                if (this.find_product_by_id(r.product_id).name.includes(k) ||
                    this.find_product_by_id(r.product_id).ruby.includes(k)) {
                    temp.push(r);
                }
            });
            result = intersection(result, temp);
        });
        return result;
    }

    /**
     * @param {StockRecord[]} records 
     * @param {Id[]} category_ids 
     * @returns {StockRecord[]}
     */
    filter_by_categories(records, category_ids) {
        let products = this.product_repo.all();
        category_ids.forEach((c) => {
            products = intersection(products, this.product_repo.find_by_category(c));
        });
        return records.filter((r1) => products.find((r2) => r1.product_id.is_equal(r2.id)) !== undefined);
    }

    /**
     * 
     * @param {StockRecord[]} records 
     * @param {number} amount 
     */
    filter_by_amount_less(records, amount) {
        return records.filter((r) => r.amount <= amount);
    }

    /**
     * 
     * @param {StockRecord[]} records 
     * @param {number} amount 
     */
    filter_by_amount_more(records, amount) {
        return records.filter((r) => r.amount >= amount);
    }

    /*
     * 
     * @param {StockRecord[]} records 
    sort_by_amount(records) {
        return records.sort((a, b) => (a.amount < b.amount) ? -1 : 1 );
    }
    */

    /**
     * @param {StockRecord[]} records 
     * @returns {StockRecord[]}
     */
    sort_by_product_name(records) {
        return records.sort((a, b) => {
            const a_name = this.product_repo.find_by_id(a.product_id).name;
            const b_name = this.product_repo.find_by_id(b.product_id).name;
            return (a_name.localeCompare(b_name, "ja"))
        })
    }

    /**
     * 
     * @param {Id} location_id 
     * @param {Id} product_id 
     * @param {number} amount 
     */
    fix_amount(location_id, product_id, amount) {
        const repo = this.__find_repo_by_id(location_id);
        repo.update(product_id, amount);
        this.history_repo.register(location_id, product_id, amount, Date.now());
    }

    /**
     * @param {Id} location_id 
     * @param {Id} product_id 
     * @returns {HistoryRecord[]}
     */
    get_histories(location_id, product_id) {
        return this.history_repo.find_by_location_product(location_id, product_id);
    }
};

function url_regexp() {
    const protocol = "(https?://)";
    const domain = "(([_a-zA-Z0-9]([-_a-zA-Z0-9]*[_a-zA-Z0-9])?\\.)+([a-zA-Z]{2,}))";
    const ip = "((\\d{1,3}\\.){3}\\d{1,3})";
    const port = "(:\\d+)";
    const path = "((/[-\\*\\.\\+\\?=;_#%&a-zA-Z0-9]+)*/?)";
    const pattern = `^${protocol}(${domain}|${ip})${port}?${path}\$`;
    return new RegExp(pattern);
}

const location_repo = new ProductRepository([
    "愛媛",
    "高知",
    "徳島",
    "香川"
].map((s) => new LocationRecord(Id.generate(), s)));
const category_repo = new CategoryRepository([
    "日用品",
    "本",
    "洗剤",
    "掃除用具",
    "飲料",
    "食料",
    "保存食",
    "清涼飲料",
    "お茶",
    "家具",
    "照明",
    "テレビ",
    "PC",
    "PC周辺機器",
    "マウス",
    "キーボード",
    "ストレージ",
    "HDD",
    "SSD",
    "USBメモリ",
    "SDカード",
    "microSD"
].map((c) => new CategoryRecord(Id.generate(), c)));

const product_repo = new ProductRepository([]);
const stock_repos = location_repo.all().map((l) => new StockRepository(l.id, []));
const history_repo = new HistoryRepository([]);

const stock_service = new StockService(
    location_repo,
    category_repo,
    product_repo,
    stock_repos,
    history_repo
);

const location_select = document.getElementById("location");
const filter_button = document.getElementById("filter-button");
const filter_modal = document.getElementById("filter-modal");
const filter_modal_body = document.getElementById("filter-modal-body");
const category_list = document.getElementById("category-list");
const search_input = document.getElementById("search");
const table_body = document.getElementById("table-body");
// const show_no_amount_record = document.getElementById("show-no-amount-record")
const amount_less = document.getElementById("amount-less");
const amount_more = document.getElementById("amount-more");

const menu_modal = document.getElementById("menu-modal");
const menu_modal_body = document.getElementById("menu-modal-body");
const receiving_button = document.getElementById("receiving");
const shipping_button = document.getElementById("shipping");
const transfer_button = document.getElementById("transfer");
const fix_amount_button = document.getElementById("fix-amount");
const amount_history_button = document.getElementById("amount-history");

const receiving_modal = document.getElementById("receiving-modal");
const receiving_location = document.getElementById("receiving-location");
const receiving_product_name = document.getElementById("receiving-product-name");
const receiving_amount = document.getElementById("receiving-amount");
const receiving_ok_button = document.getElementById("receiving-ok-button");
const receiving_cancel_button = document.getElementById("receiving-cancel-button");
const receiving_error_message = document.getElementById("receiving-error-message");

const shipping_modal = document.getElementById("shipping-modal");
const shipping_location = document.getElementById("shipping-location");
const shipping_product_name = document.getElementById("shipping-product-name");
const shipping_amount = document.getElementById("shipping-amount");
const shipping_ok_button = document.getElementById("shipping-ok-button");
const shipping_cancel_button = document.getElementById("shipping-cancel-button");
const shipping_error_message = document.getElementById("shipping-error-message");

const transfer_modal = document.getElementById("transfer-modal");
const transfer_location_from = document.getElementById("transfer-location-from");
const transfer_location_to = document.getElementById("transfer-location-to");
const transfer_product_name = document.getElementById("transfer-product-name");
const transfer_amount = document.getElementById("transfer-amount");
const transfer_ok_button = document.getElementById("transfer-ok-button");
const transfer_cancel_button = document.getElementById("transfer-cancel-button");
const transfer_error_message = document.getElementById("transfer-error-message");

const fix_amount_modal = document.getElementById("fix-amount-modal");
const fix_amount_product_name = document.getElementById("fix-amount-product-name");
const fixed_amount = document.getElementById("fixed-amount");
const fix_amount_ok_button = document.getElementById("fix-amount-ok-button");
const fix_amount_cancel_button = document.getElementById("fix-amount-cancel-button");
const fix_amount_error_message = document.getElementById("fix-amount-error-message");

const amount_history_modal = document.getElementById("amount-history-modal");
const amount_history_close_button = document.getElementById("amount-history-close-button");
const amount_history_canvas = document.getElementById("amount-history-graph");

const product_register_button = document.getElementById("product-register");
const product_register_modal = document.getElementById("product-register-modal");
const product_register_location = document.getElementById("product-register-location");
const product_register_product_name = document.getElementById("product-register-product-name");
const product_register_product_ruby = document.getElementById("product-register-product-ruby");
const product_register_amount = document.getElementById("product-register-amount");
const product_register_url = document.getElementById("product-register-url");
const product_register_ok_button = document.getElementById("product-register-ok-button");
const product_register_cancel_button = document.getElementById("product-register-cancel-button");
const product_register_error_message = document.getElementById("product-register-error-message");
const product_register_categories = document.getElementById("product-register-categories")

const NATIONWIDE_WORD = "全国";
const SEPARATE_TEXT = "----------------";
const URL_REGEXP = url_regexp();

let selected_record_product_id = undefined;
let amount_history_graph = new Chart(amount_history_canvas.getContext("2d"));

/**
 * @param {HTMLElement} element 
 * @param {LocationRecord[]} locations 
 * @param {boolean} contain_nation_wide 
 */
function register_location_options(element, locations, contain_nation_wide) {
    element.innerHTML = "";

    if (contain_nation_wide) {
        element.appendChild(document.createElement("option")).textContent = NATIONWIDE_WORD;

        const separator = document.createElement("option");
        separator.textContent = SEPARATE_TEXT;
        separator.disabled = true;
        element.appendChild(separator);
    }

    locations.forEach((l) => {
        const option = document.createElement("option");
        option.textContent = l.name;
        option.dataset.raw_id = l.id.raw_id;
        element.appendChild(option);
    });
}

/**
 * @param {HTMLElement} element 
 * @param {CategoryRecord[]} categories 
 */
function register_category_options(element, categories) {
    element.innerHTML = "";

    categories.forEach((c) => {
        const category_checkbox = document.createElement("div");
        category_checkbox.classList.add("category-checkbox");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.dataset.raw_id = c.id.raw_id;
        const p = document.createElement("p");
        p.textContent = c.name;
        category_checkbox.appendChild(checkbox);
        category_checkbox.appendChild(p);
        element.appendChild(category_checkbox);
    });
}

/**
 * @param {HTMLElement} element 
 * @returns {location_id}
 */
function selected_location(element) {
    const raw_id = element.options[element.selectedIndex].dataset.raw_id;
    return new Id(raw_id);
}

/**
 * @param {StockRecord[]} records 
 * @param {boolean} enable_click 
 */
function render_table(records, enable_click) {
    table_body.innerHTML = "";
    records.forEach((r) => {
        const tr = table_body.appendChild(document.createElement("tr"));
        tr.dataset.raw_id = r.product_id.raw_id;
        
        if (r.amount === 0) {
            tr.classList.add("no-amount");
        }

        if (enable_click) {
            tr.classList.add("focus-tr");
        }

        const product_name = tr.appendChild(document.createElement("td"));

        const product = stock_service.find_product_by_id(r.product_id);
        if (product.url !== "") {
            const a = document.createElement("a");
            a.textContent = product.name;
            a.href = product.url;
            product_name.appendChild(a);
        } else {
            product_name.textContent = product.name;
        }

        const amount = tr.appendChild(document.createElement("td"));
        amount.classList.add("numeric-column");
        amount.textContent = r.amount;
    });
}

function restore_data() {
    const location_repo_json = localStorage.getItem("location-repo-data");
    const category_repo_json = localStorage.getItem("category-repo-data");
    const product_repo_json = localStorage.getItem("product-repo-data");
    const history_repo_json = localStorage.getItem("history-repo-data");
    const stock_repos_json = localStorage.getItem("stock-repos-data");

    if (location_repo_json !== null) {
        stock_service.location_repo = LocationRepository.import_json(location_repo_json);
    }
    if (category_repo_json !== null) {
        stock_service.category_repo = CategoryRepository.import_json(category_repo_json);
    }
    if (product_repo_json !== null) {
        stock_service.product_repo = ProductRepository.import_json(product_repo_json);
    }
    if (history_repo_json !== null) {
        stock_service.history_repo = HistoryRepository.import_json(history_repo_json);
    }
    if (stock_repos_json !== null) {
        stock_service.stock_repos = JSON.parse(stock_repos_json).map((e) => StockRepository.import_json(JSON.stringify(e)));
    }
}

function backup_data() {
    localStorage.clear();
    localStorage.setItem("location-repo-data", JSON.stringify(stock_service.location_repo));
    localStorage.setItem("category-repo-data", JSON.stringify(stock_service.category_repo));
    localStorage.setItem("product-repo-data", JSON.stringify(stock_service.product_repo));
    localStorage.setItem("history-repo-data", JSON.stringify(stock_service.history_repo));
    localStorage.setItem("stock-repos-data", JSON.stringify(stock_service.stock_repos));
}

function update_table() {
    backup_data();

    let records = [];
    let enable_click = false;

    if (location_select.value !== NATIONWIDE_WORD) {
        const location_id = selected_location(location_select);
        records = stock_service.get_local_stock(location_id);
        enable_click = true;
    } else {
        records = stock_service.get_nationwide_stock();
    }

    const category_ids = Array.from(category_list.children)
        .map((c) => Array.from(c.children)[0])
        .filter((c) => c.checked).map((c) => new Id(c.dataset.raw_id));
    let filtered_records;
    if (category_ids.length !== 0) {
        filtered_records = intersection(records, stock_service.filter_by_categories(records, category_ids));
    } else {
        filtered_records = records;
    }

    if (amount_less.value !== "") {
        filtered_records = intersection(
            filtered_records,
            stock_service.filter_by_amount_less(filtered_records, parseInt(amount_less.value))
        );
    }

    if (amount_more.value !== "") {
        filtered_records = intersection(
            filtered_records,
            stock_service.filter_by_amount_more(filtered_records, parseInt(amount_more.value))
        );
    }

    // NOTE: 半角と全角スペースでの分割
    const keywords = search_input.value
        .split(" ")
        .map((s) => s.split("　"))
        .reduce((acc, v) => {
            acc.push([...v]);
            return acc;
        });
    filtered_records = stock_service.filter_by_keywords(filtered_records, keywords);

    const sorted_records = stock_service.sort_by_product_name(filtered_records);

    // const is_show_no_amount_record = show_no_amount_record.checked;

    render_table(sorted_records, enable_click);
}

/**
 * @param {HTMLElement} element 
 */
function open_modal(element) {
    element.classList.add("modal-show");
}

/**
 * @param {HTMLElement} element 
 */
function close_modal(element) {
    element.classList.remove("modal-show");
}

/**
 * @param {Id} location_id 
 * @param {string} product_name 
 * @param {number} amount 
 * @param {string} error_message
 */
function init_receiving_modal(location_id, product_name, amount, error_message) {
    Array.from(receiving_location.options).forEach((o, index) =>{
        if (location_id.is_equal(new Id(o.dataset.raw_id))) {
            receiving_location.selectedIndex = index;
        }
    });
    receiving_product_name.value = product_name;
    receiving_amount.value = amount;
    receiving_error_message.textContent = error_message;
}

/**
 * @param {Id} location_id 
 * @param {string} product_name 
 * @param {number} amount 
 * @param {string} error_message
 */
function init_shipping_modal(location_id, product_name, amount, error_message) {
    Array.from(shipping_location.options).forEach((o, index) =>{
        if (location_id.is_equal(new Id(o.dataset.raw_id))) {
            shipping_location.selectedIndex = index;
        }
    });
    shipping_product_name.value = product_name;
    shipping_amount.value = amount;
    shipping_error_message.textContent = error_message;
}

/**
 * @param {Id} location_id_from 
 * @param {Id} location_id_to 
 * @param {string} product_name 
 * @param {number} amount 
 */
function init_transfer_modal(location_id_from, location_id_to, product_name, amount, error_message) {
    Array.from(transfer_location_from.options).forEach((o, index) =>{
        if (location_id_from.is_equal(new Id(o.dataset.raw_id))) {
            transfer_location_from.selectedIndex = index;
        }
    });
    Array.from(transfer_location_to.options).forEach((o, index) =>{
        if (location_id_to.is_equal(new Id(o.dataset.raw_id))) {
            transfer_location_to.selectedIndex = index;
        }
    });
    transfer_product_name.value = product_name;
    transfer_amount.value = amount;
    transfer_error_message.textContent = error_message;
}

/**
 * 
 * @param {Id} location_id 
 * @param {string} product_name 
 * @param {string} product_ruby 
 * @param {number} amount 
 * @param {string} url 
 * @param {string} error_message 
 */
function init_product_register_modal(location_id, product_name, product_ruby, amount, url, error_message) {
    Array.from(product_register_location.options).forEach((o, index) =>{
        if (location_id.is_equal(new Id(o.dataset.raw_id))) {
            product_register_location.selectedIndex = index;
        }
    });
    product_register_product_name.value = product_name;
    product_register_product_ruby.value = product_ruby;
    product_register_amount.value = amount;
    product_register_url.value = url;
    product_register_error_message.textContent = error_message;
}

/**
 * 
 * @param {string} product_name 
 * @param {number} amount 
 * @param {string} error_message 
 */
function init_fix_amount_modal(product_name, amount, error_message) {
    fix_amount_product_name.textContent = product_name;
    fixed_amount.value = amount;
    fix_amount_error_message.textContent = error_message;
}

/**
 * @param {HistoryRecord[]} histories 
 */
function init_amount_history_modal(histories) {
    if (amount_history_graph) {
        amount_history_graph.destroy();
    }

    const sorted_by_amount = histories.map((h) => h.amount).sort((a, b) => a < b ? -1 : 1);
    const sorted_by_date = histories.map((h) => h.date).sort((a, b) => a < b ? -1 : 1);
    const min_date =  sorted_by_date[0];
    const max_date = sorted_by_date[sorted_by_date.length - 1];
    const max_amount = sorted_by_amount[sorted_by_amount.length - 1];

    amount_history_graph = new Chart(amount_history_canvas.getContext("2d"), {
        type: "line",
        data: {
            datasets: [{
                label: '在庫数',
                data: histories.map((h) => { return {x: new Date(h.date), y: h.amount}; }),
                borderColor: 'rgba(94, 118, 255, 1)',
            }],
        },
        options: {
            scales: {
                x: {
                    type: 'time',
                    time: { minUnit: "hour" }
                }
            },
            transitions: { zoom: { animation: { duration: 0 } } },
            plugins: {zoom: {
                limits: {
                    y: { min: 0, max: max_amount + Math.floor(max_amount / 10) },
                    x: { min: new Date(min_date - (60 * 60 * 24)), max: new Date(max_date + (60 * 60 * 24)) }
                },
                pan: { enabled: true, mode: "xy", },
                zoom: { wheel: { enabled: true }, pinch: { enabled: true }, mode: "xy", },
            }}
        }
    });

    // amount_history_graph.zoomScale("x", { min: max_date - (60 * 60), max: max_date + (60 * 60) });
    // amount_history_graph.zoomScale("y", { min: 0, max: max_amount + Math.floor(max_amount / 10) });
    amount_history_graph.update();
}

location_select.addEventListener("change", update_table);
search_input.addEventListener("input", update_table);

table_body.addEventListener("click", (e) => {
    if (location_select.value === NATIONWIDE_WORD) {
        return;
    }

    const product_id = new Id(e.target.parentElement.dataset.raw_id);
    if (product_id === undefined) { return; }

    selected_record_product_id = product_id;

    menu_modal_body.style.top = `${e.pageY + window.scrollY}px`;
    menu_modal_body.style.left = `${e.pageX + window.scrollX}px`;

    open_modal(menu_modal);
});

filter_button.addEventListener("click", () => {
    const button_position = filter_button.getBoundingClientRect();
    filter_modal_body.style.top = `${button_position.bottom + window.scrollY}px`;
    filter_modal_body.style.left = `${button_position.left + window.scrollX}px`;
    open_modal(filter_modal);
});

filter_modal.addEventListener("click", () => {
    close_modal(filter_modal);
});

filter_modal_body.addEventListener("click", (e) => {
    // NOTE: 親に伝播してメニューが閉じるのを防ぐ
    e.stopPropagation();

    update_table();
});

menu_modal.addEventListener("click", () => {
    selected_record_product_id = undefined;
    close_modal(menu_modal);
});

menu_modal_body.addEventListener("click", (e) => {
    // NOTE: 親に伝播してメニューが閉じるのを防ぐ
    e.stopPropagation();
});

receiving_button.addEventListener("click", () => {
    close_modal(menu_modal);
    if (selected_record_product_id === undefined) { return; }
    const location_id = selected_location(location_select);
    const record = stock_service.find_by_location_and_product(location_id, selected_record_product_id);
    init_receiving_modal(
        location_id,
        stock_service.find_product_by_id(record.product_id).name,
        undefined,
        ""
    );
    open_modal(receiving_modal);
});

shipping_button.addEventListener("click", () => {
    close_modal(menu_modal);
    if (selected_record_product_id === undefined) { return; }
    const location_id = selected_location(location_select);
    const record = stock_service.find_by_location_and_product(location_id, selected_record_product_id);
    init_shipping_modal(
        location_id,
        stock_service.find_product_by_id(record.product_id).name,
        undefined,
        ""
    );
    open_modal(shipping_modal);
});

transfer_button.addEventListener("click", () => {
    close_modal(menu_modal);
    if (selected_record_product_id === undefined) { return; }
    const location_id = selected_location(location_select);
    const record = stock_service.find_by_location_and_product(location_id, selected_record_product_id);
    init_transfer_modal(
        location_id,
        Id.generate(),
        stock_service.find_product_by_id(record.product_id).name,
        undefined,
        ""
    );
    open_modal(transfer_modal);
});

fix_amount_button.addEventListener("click", () => {
    close_modal(menu_modal);
    if (selected_record_product_id === undefined) { return; }
    const location_id = selected_location(location_select);
    const record = stock_service.find_by_location_and_product(location_id, selected_record_product_id);
    init_fix_amount_modal(
        stock_service.find_product_by_id(record.product_id).name,
        record.amount,
        ""
    );
    open_modal(fix_amount_modal);
});

amount_history_button.addEventListener("click", () => {
    close_modal(menu_modal);
    const location_id = selected_location(location_select);
    if (selected_record_product_id === undefined) { return; }
    const histories = stock_service.get_histories(location_id, selected_record_product_id);
    init_amount_history_modal(histories);
    open_modal(amount_history_modal);
});

amount_less.addEventListener("input", () => {
    const value = amount_less.value;
    if (isNaN(parseInt(value))) {
        amount_less.value = "";
        update_table();
        return;
    }
    if (parseInt(value) < 0) {
        amount_less.value = 0;
    }
    if (value - parseInt(value) !== 0 ) {
        amount_less.value = parseInt(value);
    }
    update_table();
});

amount_more.addEventListener("input", () => {
    const value = amount_more.value;
    if (isNaN(parseInt(value))) {
        amount_more.value = "";
        update_table();
        return;
    }
    if (parseInt(value) < 0) {
        amount_more.value = 0;
        return;
    }
    if (value - parseInt(value) !== 0 ) {
        amount_more.value = parseInt(value);
        return;
    }
    update_table();
});

amount_history_close_button.addEventListener("click", () => {
    close_modal(amount_history_modal);
});

product_register_button.addEventListener("click", () => {
    init_product_register_modal(Id.generate(), "", "", 1, "", "");
    open_modal(product_register_modal);
});

product_register_amount.addEventListener("input", () => {
    const value = product_register_amount.value;
    if (isNaN(parseInt(value))) {
        product_register_amount.value = "";
        return;
    }
    if (parseInt(value) < 1) {
        product_register_amount.value = 1;
        return;
    }
    if (value - parseInt(value) !== 0 ) {
        product_register_amount.value = parseInt(value);
        return;
    }
});

product_register_ok_button.addEventListener("click", () => {
    const location_id = selected_location(product_register_location);
    const product_name = product_register_product_name.value;
    const product_ruby = product_register_product_ruby.value;
    const amount = parseInt(product_register_amount.value);

    if (product_name === "") {
        product_register_error_message.textContent = "品目名を入力してください";
        return;
    }
    if (product_ruby === "") {
        product_register_error_message.textContent = "読み方を入力してください";
        return;
    }
    if (isNaN(amount)) {
        product_register_error_message.textContent = "数値を入力してください";
        return;
    }

    const category_ids = Array.from(product_register_categories.children)
        .map((c) => Array.from(c.children)[0])
        .filter((c) => c.checked).map((c) => new Id(c.dataset.raw_id));
    const url = product_register_url.value;
    if (!URL_REGEXP.test(url)) {
        product_register_error_message.textContent = "無効な形式のURLです";
        return;
    }
    stock_service.register(location_id, product_name, product_ruby, amount, category_ids, url);
    update_table();
    close_modal(product_register_modal);
});

product_register_cancel_button.addEventListener("click", () => {
    close_modal(product_register_modal);
});

receiving_amount.addEventListener("input", () => {
    const value = receiving_amount.value;
    if (isNaN(parseInt(value))) {
        receiving_amount.value = "";
        return;
    }
    if (parseInt(value) < 1) {
        receiving_amount.value = 1;
        return;
    }
    if (value - parseInt(value) !== 0 ) {
        receiving_amount.value = parseInt(value);
        return;
    }
});

receiving_ok_button.addEventListener("click", () => {
    try {
        const location_id = selected_location(receiving_location);
        const product_id = stock_service.find_product_by_name(receiving_product_name.value).id;
        const amount = parseInt(receiving_amount.value);

        if (isNaN(amount)) {
            receiving_error_message.textContent = "数値を入力してください";
            return;
        }

        stock_service.receiving(location_id, product_id, amount);
    } catch (e) {
        if (e === RepositoryError.RecordNotFound) {
            receiving_error_message.textContent = "指定された品目が見つかりません";
        }
        console.log(e);
        return;
    }

    selected_record_product_id = undefined;
    update_table();
    close_modal(receiving_modal);
});

receiving_cancel_button.addEventListener("click", () => {
    selected_record_product_id = undefined;
    close_modal(receiving_modal);
});

shipping_amount.addEventListener("input", () => {
    const value = shipping_amount.value;
    if (isNaN(parseInt(value))) {
        shipping_amount.value = "";
        return;
    }
    if (parseInt(value) < 1) {
        shipping_amount.value = 1;
        return;
    }
    if (value - parseInt(value) !== 0 ) {
        shipping_amount.value = parseInt(value);
        return;
    }
});

shipping_ok_button.addEventListener("click", () => {
    try {
        const location_id = selected_location(shipping_location);
        const product_id = stock_service.find_product_by_name(shipping_product_name.value).id;
        const amount = parseInt(shipping_amount.value);

        if (isNaN(amount)) {
            shipping_error_message.textContent = "数値を入力してください";
            return;
        }

        stock_service.shipping(location_id, product_id, amount);
    } catch (e) {
        if (e === RepositoryError.RecordNotFound) {
            shipping_error_message.textContent = "指定された品目が見つかりません";
        }
        if (e === ServiceError.AmountTooBig) {
            shipping_error_message.textContent = "個数の値が在庫数を超えています";
        }
        console.log(e);
        return;
    }

    selected_record_product_id = undefined;
    update_table();
    close_modal(shipping_modal);
});

shipping_cancel_button.addEventListener("click", () => {
    selected_record_product_id = undefined;
    close_modal(shipping_modal);
});

transfer_amount.addEventListener("input", () => {
    const value = transfer_amount.value;
    if (isNaN(parseInt(value))) {
        transfer_amount.value = "";
        return;
    }
    if (parseInt(value) < 1) {
        transfer_amount.value = 1;
        return;
    }
    if (value - parseInt(value) !== 0 ) {
        transfer_amount.value = parseInt(value);
        return;
    }
});

transfer_ok_button.addEventListener("click", () => {
    try {
        const location_id_from = selected_location(transfer_location_from);
        const location_id_to = selected_location(transfer_location_to);
        if (location_id_from.is_equal(location_id_to)) {
            throw ServiceError.FromToSame;
        }
        const product_id = stock_service.find_product_by_name(transfer_product_name.value).id;
        const amount = parseInt(transfer_amount.value);

        if (isNaN(amount)) {
            transfer_error_message.textContent = "数値を入力してください";
            return;
        }

        stock_service.transfer(location_id_from, location_id_to, product_id, amount);
    } catch (e) {
        if (e === RepositoryError.RecordNotFound) {
            transfer_error_message.textContent = "指定された品目が見つかりません";
        }
        if (e === ServiceError.AmountTooBig) {
            transfer_error_message.textContent = "個数の値が在庫数を超えています";
        }
        if (e === ServiceError.FromToSame) {
            transfer_error_message.textContent = "移動先と移動元が同じです";
        }
        console.log(e);
        return;
    }

    selected_record_product_id = undefined;
    update_table();
    close_modal(transfer_modal);
});

transfer_cancel_button.addEventListener("click", () => {
    selected_record_product_id = undefined;
    close_modal(transfer_modal);
});

fixed_amount.addEventListener("input", () => {
    const value = fixed_amount.value;
    if (isNaN(parseInt(value))) {
        fixed_amount.value = "";
        return;
    }
    if (parseInt(value) < 0) {
        fixed_amount.value = 0;
        return;
    }
    if (value - parseInt(value) !== 0 ) {
        fixed_amount.value = parseInt(value);
        return;
    }
});

fix_amount_ok_button.addEventListener("click", () => {
    try {
        const location_id = selected_location(location_select);
        const product_id = stock_service.find_product_by_name(fix_amount_product_name.textContent).id;
        const amount = parseInt(fixed_amount.value);

        if (isNaN(amount)) {
            fix_amount_error_message.textContent = "数値を入力してください";
            return;
        }

        stock_service.fix_amount(location_id, product_id, amount);
    } catch (e) {
        console.log(e);
        return;
    }

    selected_record_product_id = undefined;
    update_table();
    close_modal(fix_amount_modal);
});

fix_amount_cancel_button.addEventListener("click", () => {
    selected_record_product_id = undefined;
    close_modal(fix_amount_modal);
});

function init() {
    // localStorage.clear();
    restore_data();
    console.info("restored data.");

    register_location_options(location_select, stock_service.get_locations(), true);
    register_location_options(receiving_location, stock_service.get_locations(), false);
    register_location_options(shipping_location, stock_service.get_locations(), false);
    register_location_options(transfer_location_from, stock_service.get_locations(), false);
    register_location_options(transfer_location_to, stock_service.get_locations(), false);
    register_location_options(product_register_location, stock_service.get_locations(), false);
    console.info("registered location to select box.");

    register_category_options(category_list, stock_service.get_categories());
    register_category_options(product_register_categories, stock_service.get_categories());
    console.info("registered category to select box.");

    update_table();
    console.info("initialized.");
}

init();
