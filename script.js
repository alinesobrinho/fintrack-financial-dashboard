// ========================================
// FINTRACK
// ========================================


// ========================================
// DADOS INICIAIS
// ========================================

const defaultTransactions = [

    {
        id: 1,
        description: "Salário",
        amount: 3500,
        type: "income",
        category: "Salário",
        date: "2026-08-05"
    },

    {
        id: 2,
        description: "Aluguel",
        amount: 1200,
        type: "expense",
        category: "Moradia",
        date: "2026-08-06"
    },

    {
        id: 3,
        description: "Supermercado",
        amount: 450,
        type: "expense",
        category: "Alimentação",
        date: "2026-08-08"
    },

    {
        id: 4,
        description: "Freelance",
        amount: 800,
        type: "income",
        category: "Freelance",
        date: "2026-08-10"
    },

    {
        id: 5,
        description: "Internet",
        amount: 100,
        type: "expense",
        category: "Contas",
        date: "2026-08-11"
    },

    {
        id: 6,
        description: "Cinema",
        amount: 80,
        type: "expense",
        category: "Lazer",
        date: "2026-08-13"
    }

];


// ========================================
// LOCAL STORAGE
// ========================================

let transactions = loadTransactions();


// Guarda o ID que está sendo editado.

let editingTransactionId = null;


function loadTransactions() {

    const savedTransactions =
        localStorage.getItem(
            "fintrack_transactions"
        );


    if (savedTransactions) {

        return JSON.parse(
            savedTransactions
        );

    }


    localStorage.setItem(
        "fintrack_transactions",
        JSON.stringify(
            defaultTransactions
        )
    );


    return [
        ...defaultTransactions
    ];

}


function saveTransactions() {

    localStorage.setItem(
        "fintrack_transactions",
        JSON.stringify(
            transactions
        )
    );

}


// ========================================
// ELEMENTOS
// ========================================

const balanceElement =
    document.getElementById(
        "balance"
    );


const incomeElement =
    document.getElementById(
        "income"
    );


const expensesElement =
    document.getElementById(
        "expenses"
    );


const savingsElement =
    document.getElementById(
        "savings"
    );


const balanceStatus =
    document.getElementById(
        "balanceStatus"
    );


const savingsStatus =
    document.getElementById(
        "savingsStatus"
    );


const currentMonthElement =
    document.getElementById(
        "currentMonth"
    );


const insightTitle =
    document.getElementById(
        "insightTitle"
    );


const insightText =
    document.getElementById(
        "insightText"
    );


const chartPeriodText =
    document.getElementById(
        "chartPeriodText"
    );


const periodFilter =
    document.getElementById(
        "periodFilter"
    );


const transactionList =
    document.getElementById(
        "transactionList"
    );


const allTransactionsList =
    document.getElementById(
        "allTransactionsList"
    );


const transactionCount =
    document.getElementById(
        "transactionCount"
    );


// ========================================
// BOTÃO EXPORTAR CSV
// ========================================

const exportCsvButton =
    document.getElementById(
        "exportCsvButton"
    );


// ========================================
// MODAL
// ========================================

const modal =
    document.getElementById(
        "transactionModal"
    );


const modalTitle =
    document.getElementById(
        "modalTitle"
    );


const modalDescription =
    document.getElementById(
        "modalDescription"
    );


const saveButton =
    document.getElementById(
        "saveButton"
    );


const closeModalButton =
    document.getElementById(
        "closeModal"
    );


const cancelModalButton =
    document.getElementById(
        "cancelModal"
    );


const transactionForm =
    document.getElementById(
        "transactionForm"
    );


// ========================================
// FORM
// ========================================

const descriptionInput =
    document.getElementById(
        "description"
    );


const amountInput =
    document.getElementById(
        "amount"
    );


const typeInput =
    document.getElementById(
        "type"
    );


const categoryInput =
    document.getElementById(
        "category"
    );


const dateInput =
    document.getElementById(
        "date"
    );


// ========================================
// FILTROS
// ========================================

const searchInput =
    document.getElementById(
        "searchInput"
    );


const typeFilter =
    document.getElementById(
        "typeFilter"
    );


const categoryFilter =
    document.getElementById(
        "categoryFilter"
    );


// ========================================
// PÁGINAS
// ========================================

const pages = {

    dashboard:
        document.getElementById(
            "dashboardPage"
        ),

    transactions:
        document.getElementById(
            "transactionsPage"
        ),

    categories:
        document.getElementById(
            "categoriesPage"
        )

};


// ========================================
// GRÁFICOS
// ========================================

let incomeExpenseChart = null;

let categoryChart = null;


// ========================================
// FORMATAÇÃO
// ========================================

function formatCurrency(value) {

    return value.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


function formatDate(date) {

    const dateObject =
        new Date(
            `${date}T00:00:00`
        );


    return dateObject.toLocaleDateString(
        "pt-BR"
    );

}


// ========================================
// DATA
// ========================================

function setTodayDate() {

    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    dateInput.value =
        today;

}


function setCurrentMonth() {

    const today =
        new Date();


    const month =
        today.toLocaleDateString(
            "pt-BR",
            {
                month: "long",
                year: "numeric"
            }
        );


    currentMonthElement.textContent =
        month.charAt(0).toUpperCase() +
        month.slice(1);

}


// ========================================
// FILTRO DE PERÍODO
// ========================================

function getFilteredTransactions() {

    const period =
        periodFilter.value;


    const today =
        new Date();


    today.setHours(
        23,
        59,
        59,
        999
    );


    if (
        period === "all"
    ) {

        return [
            ...transactions
        ];

    }


    let startDate =
        new Date(
            today
        );


    if (
        period === "month"
    ) {

        startDate =
            new Date(
                today.getFullYear(),
                today.getMonth(),
                1
            );

    }


    if (
        period === "3months"
    ) {

        startDate =
            new Date(
                today.getFullYear(),
                today.getMonth() - 2,
                1
            );

    }


    if (
        period === "6months"
    ) {

        startDate =
            new Date(
                today.getFullYear(),
                today.getMonth() - 5,
                1
            );

    }


    if (
        period === "year"
    ) {

        startDate =
            new Date(
                today.getFullYear(),
                0,
                1
            );

    }


    startDate.setHours(
        0,
        0,
        0,
        0
    );


    return transactions.filter(
        transaction => {

            const transactionDate =
                new Date(
                    `${transaction.date}T00:00:00`
                );


            return (
                transactionDate >=
                startDate
                &&
                transactionDate <=
                today
            );

        }
    );

}


// ========================================
// NAVEGAÇÃO
// ========================================

const menuItems =
    document.querySelectorAll(
        ".menu-item"
    );


menuItems.forEach(
    item => {

        item.addEventListener(
            "click",
            event => {

                event.preventDefault();


                showPage(
                    item.dataset.page
                );

            }
        );

    }
);


function showPage(pageName) {

    Object.values(
        pages
    ).forEach(
        page => {

            page.classList.remove(
                "active-page"
            );

        }
    );


    if (
        pages[pageName]
    ) {

        pages[pageName]
            .classList.add(
                "active-page"
            );

    }


    menuItems.forEach(
        item => {

            item.classList.remove(
                "active"
            );


            if (
                item.dataset.page ===
                pageName
            ) {

                item.classList.add(
                    "active"
                );

            }

        }
    );


    if (
        pageName ===
        "transactions"
    ) {

        renderAllTransactions();

    }


    if (
        pageName ===
        "categories"
    ) {

        renderCategories();

    }

}


// ========================================
// RESUMO
// ========================================

function calculateSummary() {

    const filteredTransactions =
        getFilteredTransactions();


    const income =
        filteredTransactions

            .filter(
                transaction =>
                    transaction.type ===
                    "income"
            )

            .reduce(
                (
                    total,
                    transaction
                ) =>
                    total +
                    transaction.amount,
                0
            );


    const expenses =
        filteredTransactions

            .filter(
                transaction =>
                    transaction.type ===
                    "expense"
            )

            .reduce(
                (
                    total,
                    transaction
                ) =>
                    total +
                    transaction.amount,
                0
            );


    const balance =
        income - expenses;


    const savings =
        income > 0
            ? (
                balance /
                income
            ) * 100
            : 0;


    balanceElement.textContent =
        formatCurrency(
            balance
        );


    incomeElement.textContent =
        formatCurrency(
            income
        );


    expensesElement.textContent =
        formatCurrency(
            expenses
        );


    savingsElement.textContent =
        `${savings.toFixed(1)}%`;


    balanceElement.classList.remove(
        "balance-positive",
        "balance-negative"
    );


    balanceStatus.classList.remove(
        "positive",
        "negative"
    );


    if (
        balance >= 0
    ) {

        balanceElement.classList.add(
            "balance-positive"
        );


        balanceStatus.classList.add(
            "positive"
        );


        balanceStatus.textContent =
            "Saldo disponível";

    } else {

        balanceElement.classList.add(
            "balance-negative"
        );


        balanceStatus.classList.add(
            "negative"
        );


        balanceStatus.textContent =
            "Saldo abaixo das despesas";

    }


    savingsElement.classList.remove(
        "savings-positive",
        "savings-negative"
    );


    savingsStatus.classList.remove(
        "positive",
        "negative"
    );


    if (
        savings >= 0
    ) {

        savingsElement.classList.add(
            "savings-positive"
        );


        savingsStatus.classList.add(
            "positive"
        );


        savingsStatus.textContent =
            "Taxa de economia";

    } else {

        savingsElement.classList.add(
            "savings-negative"
        );


        savingsStatus.classList.add(
            "negative"
        );


        savingsStatus.textContent =
            "Você gastou mais do que recebeu";

    }


    updateFinancialInsight(
        income,
        expenses,
        balance,
        savings
    );

}


// ========================================
// INSIGHT
// ========================================

function updateFinancialInsight(
    income,
    expenses,
    balance,
    savings
) {

    if (
        income === 0 &&
        expenses === 0
    ) {

        insightTitle.textContent =
            "Nenhuma movimentação neste período";


        insightText.textContent =
            "Adicione receitas e despesas para gerar uma análise financeira.";

        return;

    }


    if (
        balance < 0
    ) {

        const deficit =
            Math.abs(
                balance
            );


        insightTitle.textContent =
            "Atenção ao seu saldo";


        insightText.textContent =
            `Suas despesas estão ${
                formatCurrency(
                    deficit
                )
            } acima das suas receitas no período selecionado.`;

        return;

    }


    if (
        savings >= 30
    ) {

        insightTitle.textContent =
            "Excelente controle financeiro!";


        insightText.textContent =
            `Você está economizando ${
                savings.toFixed(1)
            }% das suas receitas. Continue mantendo esse ritmo.`;

        return;

    }


    if (
        savings >= 10
    ) {

        insightTitle.textContent =
            "Seu saldo está positivo";


        insightText.textContent =
            `Você está economizando ${
                savings.toFixed(1)
            }% das suas receitas. Ainda há espaço para aumentar sua reserva.`;

        return;

    }


    insightTitle.textContent =
        "Seu saldo está positivo, mas pode melhorar";


    insightText.textContent =
        "Analise suas categorias de despesas e identifique onde é possível reduzir gastos.";

}


// ========================================
// TRANSAÇÕES
// ========================================

function renderTransactions() {

    transactionList.innerHTML =
        "";


    if (
        transactions.length === 0
    ) {

        transactionList.innerHTML = `

            <div class="empty-state">

                <span>
                    📋
                </span>

                <p>
                    Nenhuma transação cadastrada.
                </p>

                <small>
                    Adicione sua primeira transação.
                </small>

            </div>

        `;

        return;

    }


    const sortedTransactions =
        [...transactions]

            .sort(
                (a, b) =>
                    new Date(b.date) -
                    new Date(a.date)
            )

            .slice(
                0,
                8
            );


    sortedTransactions.forEach(
        transaction => {

            transactionList.appendChild(
                createTransactionElement(
                    transaction
                )
            );

        }
    );


    addTransactionActionEvents();

}


// ========================================
// TODAS AS TRANSAÇÕES
// ========================================

function renderAllTransactions() {

    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    const selectedType =
        typeFilter.value;


    const selectedCategory =
        categoryFilter.value;


    let filteredTransactions =
        [...transactions];


    if (
        search
    ) {

        filteredTransactions =
            filteredTransactions.filter(
                transaction =>
                    transaction.description
                        .toLowerCase()
                        .includes(search)
            );

    }


    if (
        selectedType !==
        "all"
    ) {

        filteredTransactions =
            filteredTransactions.filter(
                transaction =>
                    transaction.type ===
                    selectedType
            );

    }


    if (
        selectedCategory !==
        "all"
    ) {

        filteredTransactions =
            filteredTransactions.filter(
                transaction =>
                    transaction.category ===
                    selectedCategory
            );

    }


    filteredTransactions.sort(
        (a, b) =>
            new Date(b.date) -
            new Date(a.date)
    );


    transactionCount.textContent =
        `${filteredTransactions.length} ${
            filteredTransactions.length === 1
                ? "transação"
                : "transações"
        }`;


    allTransactionsList.innerHTML =
        "";


    if (
        filteredTransactions.length === 0
    ) {

        allTransactionsList.innerHTML = `

            <div class="empty-state">

                <span>
                    🔎
                </span>

                <p>
                    Nenhuma transação encontrada.
                </p>

                <small>
                    Tente alterar os filtros.
                </small>

            </div>

        `;

        return;

    }


    filteredTransactions.forEach(
        transaction => {

            allTransactionsList.appendChild(
                createTransactionElement(
                    transaction
                )
            );

        }
    );


    addTransactionActionEvents();

}


// ========================================
// CRIAR ITEM
// ========================================

function createTransactionElement(
    transaction
) {

    const item =
        document.createElement(
            "div"
        );


    item.classList.add(
        "transaction-item"
    );


    const icon =
        transaction.type ===
        "income"
            ? "↗"
            : "↘";


    const signal =
        transaction.type ===
        "income"
            ? "+"
            : "-";


    item.innerHTML = `

        <div class="transaction-info">

            <div class="transaction-icon">
                ${icon}
            </div>


            <div class="transaction-details">

                <div class="transaction-description">

                    ${transaction.description}

                </div>


                <div class="transaction-category">

                    ${transaction.category}

                </div>

            </div>

        </div>


        <div class="transaction-right">

            <div
                class="
                    transaction-amount
                    ${transaction.type}
                "
            >

                ${signal}
                ${formatCurrency(
                    transaction.amount
                )}

            </div>


            <div class="transaction-date">

                ${formatDate(
                    transaction.date
                )}

            </div>


            <div class="transaction-actions">

                <button
                    class="edit-button"
                    data-id="${transaction.id}"
                    title="Editar transação"
                >
                    ✏️
                </button>


                <button
                    class="delete-button"
                    data-id="${transaction.id}"
                    title="Excluir transação"
                >
                    🗑
                </button>

            </div>

        </div>

    `;


    return item;

}


// ========================================
// EVENTOS EDITAR / EXCLUIR
// ========================================

function addTransactionActionEvents() {

    const editButtons =
        document.querySelectorAll(
            ".edit-button"
        );


    const deleteButtons =
        document.querySelectorAll(
            ".delete-button"
        );


    editButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.id
                        );


                    editTransaction(
                        id
                    );

                }
            );

        }
    );


    deleteButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.id
                        );


                    deleteTransaction(
                        id
                    );

                }
            );

        }
    );

}


// ========================================
// EDITAR TRANSAÇÃO
// ========================================

function editTransaction(id) {

    const transaction =
        transactions.find(
            item =>
                item.id === id
        );


    if (
        !transaction
    ) {

        return;

    }


    editingTransactionId =
        id;


    modalTitle.textContent =
        "Editar transação";


    modalDescription.textContent =
        "Atualize os dados da sua movimentação.";


    saveButton.textContent =
        "Salvar alterações";


    descriptionInput.value =
        transaction.description;


    amountInput.value =
        transaction.amount;


    typeInput.value =
        transaction.type;


    categoryInput.value =
        transaction.category;


    dateInput.value =
        transaction.date;


    openModal();

}


// ========================================
// EXCLUIR TRANSAÇÃO
// ========================================

function deleteTransaction(id) {

    const transaction =
        transactions.find(
            item =>
                item.id === id
        );


    if (
        !transaction
    ) {

        return;

    }


    const confirmed =
        window.confirm(
            `Deseja realmente excluir "${transaction.description}"?`
        );


    if (
        !confirmed
    ) {

        return;

    }


    transactions =
        transactions.filter(
            item =>
                item.id !== id
        );


    saveTransactions();


    updateDashboard();


    renderAllTransactions();


    renderCategories();

}


// ========================================
// SALVAR FORMULÁRIO
// ========================================

transactionForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const description =
            descriptionInput.value
                .trim();


        const amount =
            Number(
                amountInput.value
            );


        const type =
            typeInput.value;


        const category =
            categoryInput.value;


        const date =
            dateInput.value;


        if (
            !description ||
            !amount ||
            !date
        ) {

            return;

        }


        // ==================================
        // MODO EDIÇÃO
        // ==================================

        if (
            editingTransactionId !==
            null
        ) {

            const transactionIndex =
                transactions.findIndex(
                    transaction =>
                        transaction.id ===
                        editingTransactionId
                );


            if (
                transactionIndex !==
                -1
            ) {

                transactions[
                    transactionIndex
                ] = {

                    ...transactions[
                        transactionIndex
                    ],

                    description,

                    amount,

                    type,

                    category,

                    date

                };

            }

        }


        // ==================================
        // NOVA TRANSAÇÃO
        // ==================================

        else {

            const newTransaction = {

                id:
                    Date.now(),

                description,

                amount,

                type,

                category,

                date

            };


            transactions.push(
                newTransaction
            );

        }


        saveTransactions();


        updateDashboard();


        renderAllTransactions();


        renderCategories();


        closeModal();

    }
);


// ========================================
// DASHBOARD
// ========================================

function updateDashboard() {

    calculateSummary();

    updateChartPeriodText();

    updateIncomeExpenseChart();

    updateCategoryChart();

    renderTransactions();

}


// ========================================
// TEXTO DO GRÁFICO
// ========================================

function updateChartPeriodText() {

    const labels = {

        month:
            "Movimentações deste mês",

        "3months":
            "Movimentações dos últimos 3 meses",

        "6months":
            "Movimentações dos últimos 6 meses",

        year:
            "Movimentações deste ano",

        all:
            "Todas as movimentações"

    };


    chartPeriodText.textContent =
        labels[
            periodFilter.value
        ];

}


// ========================================
// MESES
// ========================================

function getMonths(quantity) {

    const months = [];

    const today =
        new Date();


    for (
        let i = quantity - 1;
        i >= 0;
        i--
    ) {

        const date =
            new Date(
                today.getFullYear(),
                today.getMonth() - i,
                1
            );


        months.push({

            year:
                date.getFullYear(),

            month:
                date.getMonth(),

            label:
                date.toLocaleDateString(
                    "pt-BR",
                    {
                        month: "short"
                    }
                ).replace(
                    ".",
                    ""
                )

        });

    }


    return months;

}


// ========================================
// DADOS MENSAIS
// ========================================

function getMonthlyData() {

    const period =
        periodFilter.value;


    const today =
        new Date();


    let months = [];


    if (
        period === "month"
    ) {

        months = [

            {
                year:
                    today.getFullYear(),

                month:
                    today.getMonth(),

                label:
                    today.toLocaleDateString(
                        "pt-BR",
                        {
                            month: "short"
                        }
                    ).replace(
                        ".",
                        ""
                    )

            }

        ];

    }


    else if (
        period === "3months"
    ) {

        months =
            getMonths(3);

    }


    else if (
        period === "6months"
    ) {

        months =
            getMonths(6);

    }


    else if (
        period === "year"
    ) {

        months =
            getMonths(12);

    }


    else {

        return getAllPeriodData();

    }


    const incomeData = [];

    const expenseData = [];


    months.forEach(
        month => {

            const monthlyTransactions =
                transactions.filter(
                    transaction => {

                        const date =
                            new Date(
                                `${transaction.date}T00:00:00`
                            );


                        return (
                            date.getFullYear() ===
                            month.year
                            &&
                            date.getMonth() ===
                            month.month
                        );

                    }
                );


            const income =
                monthlyTransactions

                    .filter(
                        transaction =>
                            transaction.type ===
                            "income"
                    )

                    .reduce(
                        (
                            total,
                            transaction
                        ) =>
                            total +
                            transaction.amount,
                        0
                    );


            const expenses =
                monthlyTransactions

                    .filter(
                        transaction =>
                            transaction.type ===
                            "expense"
                    )

                    .reduce(
                        (
                            total,
                            transaction
                        ) =>
                            total +
                            transaction.amount,
                        0
                    );


            incomeData.push(
                income
            );


            expenseData.push(
                expenses
            );

        }
    );


    return {

        labels:
            months.map(
                month =>
                    month.label
                        .charAt(0)
                        .toUpperCase() +
                    month.label.slice(1)
            ),

        incomeData,

        expenseData

    };

}


// ========================================
// TODO O PERÍODO
// ========================================

function getAllPeriodData() {

    if (
        transactions.length === 0
    ) {

        return {

            labels: [],

            incomeData: [],

            expenseData: []

        };

    }


    const grouped = {};


    transactions.forEach(
        transaction => {

            const date =
                new Date(
                    `${transaction.date}T00:00:00`
                );


            const key =
                `${date.getFullYear()}-${String(
                    date.getMonth() + 1
                ).padStart(
                    2,
                    "0"
                )}`;


            if (
                !grouped[key]
            ) {

                grouped[key] = {

                    label:
                        date.toLocaleDateString(
                            "pt-BR",
                            {
                                month: "short",
                                year: "numeric"
                            }
                        ),

                    income:
                        0,

                    expense:
                        0

                };

            }


            if (
                transaction.type ===
                "income"
            ) {

                grouped[key].income +=
                    transaction.amount;

            } else {

                grouped[key].expense +=
                    transaction.amount;

            }

        }
    );


    const sortedKeys =
        Object.keys(
            grouped
        ).sort();


    return {

        labels:
            sortedKeys.map(
                key =>
                    grouped[key].label
            ),

        incomeData:
            sortedKeys.map(
                key =>
                    grouped[key].income
            ),

        expenseData:
            sortedKeys.map(
                key =>
                    grouped[key].expense
            )

    };

}


// ========================================
// GRÁFICO RECEITAS X DESPESAS
// ========================================

function createIncomeExpenseChart() {

    const canvas =
        document.getElementById(
            "incomeExpenseChart"
        );


    const data =
        getMonthlyData();


    incomeExpenseChart =
        new Chart(
            canvas,
            {

                type:
                    "bar",

                data: {

                    labels:
                        data.labels,

                    datasets: [

                        {

                            label:
                                "Receitas",

                            data:
                                data.incomeData,

                            borderRadius:
                                6,

                            maxBarThickness:
                                34

                        },


                        {

                            label:
                                "Despesas",

                            data:
                                data.expenseData,

                            borderRadius:
                                6,

                            maxBarThickness:
                                34

                        }

                    ]

                },


                options: {

                    responsive:
                        true,

                    maintainAspectRatio:
                        false,

                    interaction: {

                        intersect:
                            false,

                        mode:
                            "index"

                    },


                    plugins: {

                        legend: {

                            labels: {

                                color:
                                    "#9299a8",

                                usePointStyle:
                                    true,

                                pointStyle:
                                    "circle"

                            }

                        },


                        tooltip: {

                            backgroundColor:
                                "#11141b",

                            borderColor:
                                "#252a35",

                            borderWidth:
                                1,

                            titleColor:
                                "#f5f7fa",

                            bodyColor:
                                "#9299a8",

                            padding:
                                12,

                            callbacks: {

                                label:
                                    context =>
                                        ` ${
                                            context.dataset.label
                                        }: ${
                                            formatCurrency(
                                                context.raw
                                            )
                                        }`

                            }

                        }

                    },


                    scales: {

                        x: {

                            ticks: {

                                color:
                                    "#9299a8"

                            },

                            grid: {

                                color:
                                    "#252a35"

                            }

                        },


                        y: {

                            beginAtZero:
                                true,

                            ticks: {

                                color:
                                    "#9299a8",

                                callback:
                                    value =>
                                        formatCurrency(
                                            value
                                        )

                            },

                            grid: {

                                color:
                                    "#252a35"

                            }

                        }

                    }

                }

            }
        );

}


// ========================================
// ATUALIZAR GRÁFICO
// ========================================

function updateIncomeExpenseChart() {

    if (
        !incomeExpenseChart
    ) {

        return;

    }


    const data =
        getMonthlyData();


    incomeExpenseChart.data.labels =
        data.labels;


    incomeExpenseChart
        .data
        .datasets[0]
        .data =
        data.incomeData;


    incomeExpenseChart
        .data
        .datasets[1]
        .data =
        data.expenseData;


    incomeExpenseChart.update();

}


// ========================================
// CATEGORIAS
// ========================================

function getCategoryData() {

    const filteredTransactions =
        getFilteredTransactions();


    const expenses =
        filteredTransactions.filter(
            transaction =>
                transaction.type ===
                "expense"
        );


    const categories = {};


    expenses.forEach(
        transaction => {

            if (
                !categories[
                    transaction.category
                ]
            ) {

                categories[
                    transaction.category
                ] = 0;

            }


            categories[
                transaction.category
            ] +=
                transaction.amount;

        }
    );


    return {

        labels:
            Object.keys(
                categories
            ),

        values:
            Object.values(
                categories
            )

    };

}


// ========================================
// GRÁFICO CATEGORIAS
// ========================================

function createCategoryChart() {

    const canvas =
        document.getElementById(
            "categoryChart"
        );


    const data =
        getCategoryData();


    categoryChart =
        new Chart(
            canvas,
            {

                type:
                    "doughnut",

                data: {

                    labels:
                        data.labels,

                    datasets: [

                        {

                            data:
                                data.values,

                            borderWidth:
                                0

                        }

                    ]

                },


                options: {

                    responsive:
                        true,

                    maintainAspectRatio:
                        false,

                    cutout:
                        "68%",

                    plugins: {

                        legend: {

                            position:
                                "bottom",

                            labels: {

                                color:
                                    "#9299a8",

                                padding:
                                    15,

                                usePointStyle:
                                    true,

                                pointStyle:
                                    "circle"

                            }

                        }

                    }

                }

            }
        );

}


// ========================================
// ATUALIZAR CATEGORIAS
// ========================================

function updateCategoryChart() {

    if (
        !categoryChart
    ) {

        return;

    }


    const data =
        getCategoryData();


    categoryChart.data.labels =
        data.labels;


    categoryChart
        .data
        .datasets[0]
        .data =
        data.values;


    categoryChart.update();

}


// ========================================
// PÁGINA DE CATEGORIAS
// ========================================

function renderCategories() {

    const categoriesGrid =
        document.getElementById(
            "categoriesGrid"
        );


    const expenses =
        transactions.filter(
            transaction =>
                transaction.type ===
                "expense"
        );


    const categories = {};


    expenses.forEach(
        transaction => {

            if (
                !categories[
                    transaction.category
                ]
            ) {

                categories[
                    transaction.category
                ] = {

                    total:
                        0,

                    count:
                        0

                };

            }


            categories[
                transaction.category
            ].total +=
                transaction.amount;


            categories[
                transaction.category
            ].count++;

        }
    );


    categoriesGrid.innerHTML =
        "";


    const categoryEntries =
        Object.entries(
            categories
        );


    if (
        categoryEntries.length ===
        0
    ) {

        categoriesGrid.innerHTML = `

            <div class="empty-state">

                <span>
                    📊
                </span>

                <p>
                    Nenhuma despesa cadastrada.
                </p>

            </div>

        `;

        return;

    }


    categoryEntries

        .sort(
            (a, b) =>
                b[1].total -
                a[1].total
        )

        .forEach(
            ([name, data]) => {

                const card =
                    document.createElement(
                        "div"
                    );


                card.classList.add(
                    "category-card"
                );


                card.innerHTML = `

                    <div class="category-top">

                        <span class="category-name">

                            ${name}

                        </span>


                        <span class="category-icon">

                            ◈

                        </span>

                    </div>


                    <div class="category-value">

                        ${formatCurrency(
                            data.total
                        )}

                    </div>


                    <div class="category-count">

                        ${data.count}

                        ${
                            data.count === 1
                                ? "transação"
                                : "transações"
                        }

                    </div>

                `;


                categoriesGrid.appendChild(
                    card
                );

            }
        );

}


// ========================================
// EXPORTAR TRANSAÇÕES PARA CSV
// ========================================

function exportTransactionsToCSV() {

    if (
        transactions.length === 0
    ) {

        alert(
            "Não existem transações para exportar."
        );

        return;

    }


    const headers = [

        "Data",

        "Descrição",

        "Tipo",

        "Categoria",

        "Valor"

    ];


    const rows =
        transactions

            .slice()

            .sort(
                (a, b) =>
                    new Date(a.date) -
                    new Date(b.date)
            )

            .map(
                transaction => {

                    const type =
                        transaction.type ===
                        "income"
                            ? "Receita"
                            : "Despesa";


                    const value =
                        transaction.amount
                            .toFixed(2)
                            .replace(
                                ".",
                                ","
                            );


                    return [

                        transaction.date,

                        transaction.description,

                        type,

                        transaction.category,

                        value

                    ];

                }
            );


    const csvRows = [

        headers,

        ...rows

    ];


    const csvContent =
        csvRows

            .map(
                row =>
                    row
                        .map(
                            value =>
                                escapeCSVValue(
                                    value
                                )
                        )
                        .join(";")
            )

            .join("\n");


    /*
        BOM UTF-8

        O BOM ajuda o Excel a reconhecer
        corretamente caracteres como:

        ç
        ã
        é
        ó
        etc.
    */

    const BOM =
        "\uFEFF";


    const blob =
        new Blob(
            [
                BOM +
                csvContent
            ],
            {
                type:
                    "text/csv;charset=utf-8;"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;


    link.download =
        "fintrack-transacoes.csv";


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );

}


// ========================================
// ESCAPAR VALORES DO CSV
// ========================================

function escapeCSVValue(value) {

    const stringValue =
        String(
            value
        );


    /*
        Se o texto possuir:

        ;
        "
        quebra de linha

        colocamos o valor entre aspas.
    */

    if (
        stringValue.includes(";")
        ||
        stringValue.includes('"')
        ||
        stringValue.includes("\n")
    ) {

        return `"${stringValue.replace(
            /"/g,
            '""'
        )}"`;

    }


    return stringValue;

}


// ========================================
// EVENTO DO BOTÃO CSV
// ========================================

exportCsvButton.addEventListener(
    "click",
    exportTransactionsToCSV
);


// ========================================
// EVENTO PERÍODO
// ========================================

periodFilter.addEventListener(
    "change",
    () => {

        updateDashboard();

    }
);


// ========================================
// FILTROS
// ========================================

searchInput.addEventListener(
    "input",
    renderAllTransactions
);


typeFilter.addEventListener(
    "change",
    renderAllTransactions
);


categoryFilter.addEventListener(
    "change",
    renderAllTransactions
);


// ========================================
// VER TODAS
// ========================================

const viewAllTransactions =
    document.getElementById(
        "viewAllTransactions"
    );


viewAllTransactions.addEventListener(
    "click",
    () => {

        showPage(
            "transactions"
        );

    }
);


// ========================================
// MODAL
// ========================================

function openModal() {

    modal.classList.add(
        "show"
    );


    descriptionInput.focus();

}


function closeModal() {

    modal.classList.remove(
        "show"
    );


    resetModal();

}


function resetModal() {

    editingTransactionId =
        null;


    modalTitle.textContent =
        "Nova transação";


    modalDescription.textContent =
        "Adicione uma nova movimentação financeira.";


    saveButton.textContent =
        "Salvar transação";


    transactionForm.reset();


    setTodayDate();

}


// ========================================
// BOTÕES NOVA TRANSAÇÃO
// ========================================

document
    .querySelectorAll(
        ".add-button"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    resetModal();

                    openModal();

                }
            );

        }
    );


// ========================================
// FECHAR MODAL
// ========================================

closeModalButton.addEventListener(
    "click",
    closeModal
);


cancelModalButton.addEventListener(
    "click",
    closeModal
);


modal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            modal
        ) {

            closeModal();

        }

    }
);


// ========================================
// ESC
// ========================================

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape"
            &&
            modal.classList.contains(
                "show"
            )
        ) {

            closeModal();

        }

    }
);


// ========================================
// INICIALIZAÇÃO
// ========================================

setTodayDate();

setCurrentMonth();

updateChartPeriodText();

calculateSummary();

renderTransactions();

renderAllTransactions();

renderCategories();

createIncomeExpenseChart();

createCategoryChart();