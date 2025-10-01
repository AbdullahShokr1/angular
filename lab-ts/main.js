var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Account = /** @class */ (function () {
    function Account(acc_no, balance) {
        if (acc_no <= 0) {
            throw new Error("Account number must be a positive number.");
        }
        if (balance < 0) {
            throw new Error("Initial balance cannot be negative.");
        }
        this.Acc_no = acc_no;
        this.Balance = balance;
    }
    Account.prototype.debitAmount = function (amount) {
        if (amount <= 0) {
            console.log("Debit amount must be greater than 0.");
            return false;
        }
        if (amount > this.Balance) {
            console.log("Insufficient funds.");
            return false;
        }
        this.Balance -= amount;
        console.log("Debited: ".concat(amount, ". New Balance: ").concat(this.Balance));
        return true;
    };
    Account.prototype.creditAmount = function (amount) {
        if (amount <= 0) {
            console.log("Credit amount must be greater than 0.");
            return false;
        }
        this.Balance += amount;
        console.log("Credited: ".concat(amount, ". New Balance: ").concat(this.Balance));
        return true;
    };
    Account.prototype.getBalance = function () {
        return this.Balance;
    };
    return Account;
}());
var Current_Account = /** @class */ (function (_super) {
    __extends(Current_Account, _super);
    function Current_Account(acc_no, balance, date, interestRate) {
        var _this = _super.call(this, acc_no, balance) || this;
        _this.customers = [];
        _this.Date_of_opening = date;
        _this.interestRate = interestRate;
        return _this;
    }
    Current_Account.prototype.Interest_rate = function () {
        return this.interestRate;
    };
    Current_Account.prototype.addCustomer = function (name) {
        if (!name) {
            console.log("Customer name is required.");
            return false;
        }
        this.customers.push(name);
        console.log("Customer '".concat(name, "' added to Current Account."));
        return true;
    };
    Current_Account.prototype.removeCustomer = function (name) {
        var index = this.customers.indexOf(name);
        if (index === -1) {
            console.log("Customer '".concat(name, "' not found."));
            return false;
        }
        this.customers.splice(index, 1);
        console.log("Customer '".concat(name, "' removed from Current Account."));
        return true;
    };
    return Current_Account;
}(Account));
var Saving_Account = /** @class */ (function (_super) {
    __extends(Saving_Account, _super);
    function Saving_Account(acc_no, balance, date, minBalance) {
        var _this = _super.call(this, acc_no, balance) || this;
        _this.customers = [];
        _this.Date_of_opening = date;
        _this.minBalance = minBalance;
        if (balance < minBalance) {
            throw new Error("Initial balance must be at least ".concat(minBalance, "."));
        }
        return _this;
    }
    Saving_Account.prototype.Min_Balance = function () {
        return this.minBalance;
    };
    Saving_Account.prototype.debitAmount = function (amount) {
        if (amount <= 0) {
            console.log("Debit amount must be greater than 0.");
            return false;
        }
        if (this.Balance - amount < this.minBalance) {
            console.log("Cannot debit. Minimum balance of ".concat(this.minBalance, " must be maintained."));
            return false;
        }
        this.Balance -= amount;
        console.log("Debited: ".concat(amount, ". New Balance: ").concat(this.Balance));
        return true;
    };
    Saving_Account.prototype.addCustomer = function (name) {
        if (!name) {
            console.log("Customer name is required.");
            return false;
        }
        this.customers.push(name);
        console.log("Customer '".concat(name, "' added to Saving Account."));
        return true;
    };
    Saving_Account.prototype.removeCustomer = function (name) {
        var index = this.customers.indexOf(name);
        if (index === -1) {
            console.log("Customer '".concat(name, "' not found."));
            return false;
        }
        this.customers.splice(index, 1);
        console.log("Customer '".concat(name, "' removed from Saving Account."));
        return true;
    };
    return Saving_Account;
}(Account));
var savingAcc = new Saving_Account(101, 5000, new Date(), 1000);
savingAcc.addCustomer("Alice");
savingAcc.debitAmount(4500);
savingAcc.debitAmount(3000);
savingAcc.creditAmount(2000);
var currentAcc = new Current_Account(201, 10000, new Date(), 5);
currentAcc.addCustomer("Bob");
currentAcc.debitAmount(2000);
console.log("Current Balance:", currentAcc.getBalance());
