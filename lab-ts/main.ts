class Account {
    Acc_no: number;
    Balance: number;

    constructor(acc_no: number, balance: number) {
        if (acc_no <= 0) {
            throw new Error("Account number must be a positive number.");
        }
        if (balance < 0) {
            throw new Error("Initial balance cannot be negative.");
        }
        this.Acc_no = acc_no;
        this.Balance = balance;
    }

    debitAmount(amount: number): boolean {
        if (amount <= 0) {
            console.log("Debit amount must be greater than 0.");
            return false;
        }
        if (amount > this.Balance) {
            console.log("Insufficient funds.");
            return false;
        }
        this.Balance -= amount;
        console.log(`Debited: ${amount}. New Balance: ${this.Balance}`);
        return true;
    }

    creditAmount(amount: number): boolean {
        if (amount <= 0) {
            console.log("Credit amount must be greater than 0.");
            return false;
        }
        this.Balance += amount;
        console.log(`Credited: ${amount}. New Balance: ${this.Balance}`);
        return true;
    }

    getBalance(): number {
        return this.Balance;
    }
}

interface IAccount {
    Date_of_opening: Date;
    addCustomer(name: string): boolean;
    removeCustomer(name: string): boolean;
}

class Current_Account extends Account implements IAccount {
    Date_of_opening: Date;
    private customers: string[] = [];
    private interestRate: number;

    constructor(acc_no: number, balance: number, date: Date, interestRate: number) {
        super(acc_no, balance);
        this.Date_of_opening = date;
        this.interestRate = interestRate;
    }

    Interest_rate(): number {
        return this.interestRate;
    }

    addCustomer(name: string): boolean {
        if (!name) {
            console.log("Customer name is required.");
            return false;
        }
        this.customers.push(name);
        console.log(`Customer '${name}' added to Current Account.`);
        return true;
    }

    removeCustomer(name: string): boolean {
        const index = this.customers.indexOf(name);
        if (index === -1) {
            console.log(`Customer '${name}' not found.`);
            return false;
        }
        this.customers.splice(index, 1);
        console.log(`Customer '${name}' removed from Current Account.`);
        return true;
    }
}

class Saving_Account extends Account implements IAccount {
    Date_of_opening: Date;
    private customers: string[] = [];
    private minBalance: number;

    constructor(acc_no: number, balance: number, date: Date, minBalance: number) {
        super(acc_no, balance);
        this.Date_of_opening = date;
        this.minBalance = minBalance;

        if (balance < minBalance) {
            throw new Error(`Initial balance must be at least ${minBalance}.`);
        }
    }

    Min_Balance(): number {
        return this.minBalance;
    }

    debitAmount(amount: number): boolean {
        if (amount <= 0) {
            console.log("Debit amount must be greater than 0.");
            return false;
        }
        if (this.Balance - amount < this.minBalance) {
            console.log(`Cannot debit. Minimum balance of ${this.minBalance} must be maintained.`);
            return false;
        }
        this.Balance -= amount;
        console.log(`Debited: ${amount}. New Balance: ${this.Balance}`);
        return true;
    }

    addCustomer(name: string): boolean {
        if (!name) {
            console.log("Customer name is required.");
            return false;
        }
        this.customers.push(name);
        console.log(`Customer '${name}' added to Saving Account.`);
        return true;
    }

    removeCustomer(name: string): boolean {
        const index = this.customers.indexOf(name);
        if (index === -1) {
            console.log(`Customer '${name}' not found.`);
            return false;
        }
        this.customers.splice(index, 1);
        console.log(`Customer '${name}' removed from Saving Account.`);
        return true;
    }
}

const savingAcc = new Saving_Account(101, 5000, new Date(), 1000);
savingAcc.addCustomer("Alice");
savingAcc.debitAmount(4500); 
savingAcc.debitAmount(3000);
savingAcc.creditAmount(2000);

const currentAcc = new Current_Account(201, 10000, new Date(), 5);
currentAcc.addCustomer("Bob");
currentAcc.debitAmount(2000);
console.log("Current Balance:", currentAcc.getBalance());
