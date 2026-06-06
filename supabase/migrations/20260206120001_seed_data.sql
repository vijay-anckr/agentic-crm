-- Agentic Banking CRM Assistant - Seed Data
-- Run after schema.sql

-- Clear existing data (for re-seeding)
truncate table interactions, customer_preferences, transactions, products, customers cascade;

-- Products
insert into products (product_name, product_type, min_income, min_credit_score, interest_rate, max_amount, tenure_months, description) values
('Personal Loan', 'loan', 50000, 680, 12.5, 1500000, 60, 'Flexible personal loan for salaried and self-employed customers'),
('Pre-approved Personal Loan', 'loan', 75000, 740, 10.9, 2500000, 72, 'Pre-approved personal loan with faster disbursal for eligible customers'),
('Credit Card', 'card', 40000, 700, 3.5, 500000, 0, 'Premium credit card with rewards and travel benefits'),
('Home Loan Top-up', 'loan', 60000, 720, 9.2, 5000000, 240, 'Additional loan on existing home loan for renovation or personal needs');

-- Customers (20 varied profiles)
insert into customers (customer_id, name, age, city, occupation, monthly_income, avg_balance, credit_score, relationship_years, existing_personal_loan, existing_home_loan, existing_credit_card) values
('11111111-1111-1111-1111-111111111101', 'Priya Sharma', 32, 'Mumbai', 'Software Engineer', 120000, 250000, 780, 5, false, false, true),
('11111111-1111-1111-1111-111111111102', 'Rajesh Kumar', 45, 'Delhi', 'Business Owner', 180000, 420000, 760, 8, false, true, true),
('11111111-1111-1111-1111-111111111103', 'Anita Desai', 38, 'Bangalore', 'Product Manager', 95000, 180000, 745, 4, false, false, false),
('11111111-1111-1111-1111-111111111104', 'Vikram Singh', 29, 'Pune', 'Data Analyst', 85000, 120000, 720, 2, false, false, true),
('11111111-1111-1111-1111-111111111105', 'Meera Patel', 41, 'Ahmedabad', 'Doctor', 150000, 350000, 790, 6, false, true, true),
('11111111-1111-1111-1111-111111111106', 'Arjun Reddy', 35, 'Hyderabad', 'Architect', 110000, 200000, 735, 3, true, false, true),
('11111111-1111-1111-1111-111111111107', 'Kavita Nair', 28, 'Chennai', 'Marketing Executive', 65000, 85000, 710, 1, false, false, false),
('11111111-1111-1111-1111-111111111108', 'Suresh Iyer', 50, 'Mumbai', 'Senior Manager', 200000, 500000, 800, 10, false, true, true),
('11111111-1111-1111-1111-111111111109', 'Deepa Gupta', 33, 'Jaipur', 'Teacher', 55000, 60000, 695, 2, false, false, false),
('11111111-1111-1111-1111-111111111110', 'Rahul Mehta', 37, 'Surat', 'Chartered Accountant', 130000, 280000, 755, 5, false, false, true),
('11111111-1111-1111-1111-111111111111', 'Sneha Joshi', 26, 'Nagpur', 'Graphic Designer', 48000, 45000, 670, 1, false, false, false),
('11111111-1111-1111-1111-111111111112', 'Amit Verma', 42, 'Lucknow', 'Government Officer', 90000, 150000, 730, 7, false, true, false),
('11111111-1111-1111-1111-111111111113', 'Pooja Shah', 31, 'Indore', 'HR Manager', 78000, 110000, 715, 3, false, false, true),
('11111111-1111-1111-1111-111111111114', 'Nikhil Rao', 34, 'Kochi', 'Sales Director', 140000, 320000, 770, 4, false, false, true),
('11111111-1111-1111-1111-111111111115', 'Lakshmi Venkat', 39, 'Coimbatore', 'Pharmacist', 72000, 95000, 705, 2, true, false, false),
('11111111-1111-1111-1111-111111111116', 'Harish Malhotra', 48, 'Chandigarh', 'Real Estate Agent', 160000, 380000, 740, 6, false, true, true),
('11111111-1111-1111-1111-111111111117', 'Divya Krishnan', 27, 'Trivandrum', 'Software Developer', 88000, 130000, 725, 2, false, false, false),
('11111111-1111-1111-1111-111111111118', 'Manoj Tiwari', 44, 'Bhopal', 'Factory Supervisor', 62000, 75000, 680, 4, false, false, false),
('11111111-1111-1111-1111-111111111119', 'Ritu Agarwal', 36, 'Kolkata', 'Finance Analyst', 105000, 220000, 750, 5, false, false, true),
('11111111-1111-1111-1111-111111111120', 'Sanjay Pillai', 52, 'Mumbai', 'Retired Banker', 45000, 600000, 720, 12, false, true, true);

-- Customer Preferences (20)
insert into customer_preferences (customer_id, preferred_channel, preferred_language, preferred_tone, best_contact_time, do_not_contact) values
('11111111-1111-1111-1111-111111111101', 'WhatsApp', 'English', 'professional-friendly', '10:00 AM - 12:00 PM', false),
('11111111-1111-1111-1111-111111111102', 'WhatsApp', 'Hindi', 'formal', '2:00 PM - 4:00 PM', false),
('11111111-1111-1111-1111-111111111103', 'WhatsApp', 'English', 'professional-friendly', '11:00 AM - 1:00 PM', false),
('11111111-1111-1111-1111-111111111104', 'WhatsApp', 'English', 'casual-friendly', '6:00 PM - 8:00 PM', false),
('11111111-1111-1111-1111-111111111105', 'WhatsApp', 'English', 'professional-friendly', '9:00 AM - 11:00 AM', false),
('11111111-1111-1111-1111-111111111106', 'WhatsApp', 'English', 'formal', '3:00 PM - 5:00 PM', false),
('11111111-1111-1111-1111-111111111107', 'WhatsApp', 'English', 'casual-friendly', '5:00 PM - 7:00 PM', false),
('11111111-1111-1111-1111-111111111108', 'WhatsApp', 'English', 'formal', '10:00 AM - 12:00 PM', false),
('11111111-1111-1111-1111-111111111109', 'WhatsApp', 'Hindi', 'professional-friendly', '4:00 PM - 6:00 PM', false),
('11111111-1111-1111-1111-111111111110', 'WhatsApp', 'English', 'professional-friendly', '11:00 AM - 1:00 PM', false),
('11111111-1111-1111-1111-111111111111', 'WhatsApp', 'English', 'casual-friendly', '12:00 PM - 2:00 PM', false),
('11111111-1111-1111-1111-111111111112', 'WhatsApp', 'Hindi', 'formal', '10:00 AM - 12:00 PM', false),
('11111111-1111-1111-1111-111111111113', 'WhatsApp', 'English', 'professional-friendly', '2:00 PM - 4:00 PM', false),
('11111111-1111-1111-1111-111111111114', 'WhatsApp', 'English', 'formal', '9:00 AM - 11:00 AM', false),
('11111111-1111-1111-1111-111111111115', 'WhatsApp', 'English', 'professional-friendly', '3:00 PM - 5:00 PM', false),
('11111111-1111-1111-1111-111111111116', 'WhatsApp', 'Hindi', 'formal', '11:00 AM - 1:00 PM', false),
('11111111-1111-1111-1111-111111111117', 'WhatsApp', 'English', 'casual-friendly', '6:00 PM - 8:00 PM', false),
('11111111-1111-1111-1111-111111111118', 'WhatsApp', 'Hindi', 'professional-friendly', '4:00 PM - 6:00 PM', false),
('11111111-1111-1111-1111-111111111119', 'WhatsApp', 'English', 'professional-friendly', '10:00 AM - 12:00 PM', false),
('11111111-1111-1111-1111-111111111120', 'WhatsApp', 'English', 'formal', '9:00 AM - 11:00 AM', true);

-- Interactions (15)
insert into interactions (customer_id, interaction_date, channel, product_discussed, outcome, notes) values
('11111111-1111-1111-1111-111111111101', current_date - 25, 'WhatsApp', 'Personal Loan', 'interested', 'Asked about personal loan interest rates last month'),
('11111111-1111-1111-1111-111111111102', current_date - 45, 'Branch Visit', 'Home Loan Top-up', 'positive', 'Discussed home renovation plans, open to top-up loan'),
('11111111-1111-1111-1111-111111111103', current_date - 15, 'Phone', 'Credit Card', 'interested', 'Wanted premium credit card with travel rewards'),
('11111111-1111-1111-1111-111111111104', current_date - 60, 'WhatsApp', 'Personal Loan', 'not interested', 'Already exploring other bank options'),
('11111111-1111-1111-1111-111111111105', current_date - 30, 'Email', 'Personal Loan', 'positive', 'Requested loan amount estimate for medical equipment'),
('11111111-1111-1111-1111-111111111106', current_date - 10, 'WhatsApp', 'Personal Loan', 'follow up', 'Existing loan customer, may need top-up'),
('11111111-1111-1111-1111-111111111108', current_date - 5, 'Branch Visit', 'Credit Card', 'interested', 'Asked about premium card upgrade'),
('11111111-1111-1111-1111-111111111110', current_date - 20, 'WhatsApp', 'Pre-approved Personal Loan', 'interested', 'Responded positively to pre-approved offer email'),
('11111111-1111-1111-1111-111111111112', current_date - 90, 'Phone', 'Home Loan Top-up', 'positive', 'Planning home extension next quarter'),
('11111111-1111-1111-1111-111111111114', current_date - 35, 'WhatsApp', 'Personal Loan', 'interested', 'Needs funds for business expansion'),
('11111111-1111-1111-1111-111111111116', current_date - 50, 'Branch Visit', 'Personal Loan', 'positive', 'Discussed investment property purchase'),
('11111111-1111-1111-1111-111111111117', current_date - 12, 'WhatsApp', 'Credit Card', 'interested', 'Asked about cashback credit card'),
('11111111-1111-1111-1111-111111111119', current_date - 8, 'WhatsApp', 'Personal Loan', 'interested', 'Recently contacted about loan options'),
('11111111-1111-1111-1111-111111111107', current_date - 120, 'Phone', 'Credit Card', 'not interested', 'Prefers debit card usage'),
('11111111-1111-1111-1111-111111111113', current_date - 40, 'WhatsApp', 'Personal Loan', 'follow up', 'Requested callback after salary increment');

-- Transactions (100+ across customers)
-- Priya Sharma - high value, salary + large expense
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111101', current_date - 2, 120000, 'credit', 'salary', 'Monthly salary credit'),
('11111111-1111-1111-1111-111111111101', current_date - 5, 65000, 'debit', 'shopping', 'Electronics purchase'),
('11111111-1111-1111-1111-111111111101', current_date - 10, 15000, 'debit', 'utilities', 'Utility bills'),
('11111111-1111-1111-1111-111111111101', current_date - 15, 120000, 'credit', 'salary', 'Monthly salary credit'),
('11111111-1111-1111-1111-111111111101', current_date - 20, 8000, 'debit', 'food', 'Restaurant payments');

-- Rajesh Kumar - business owner, large transactions
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111102', current_date - 3, 180000, 'credit', 'salary', 'Business income'),
('11111111-1111-1111-1111-111111111102', current_date - 7, 85000, 'debit', 'business', 'Supplier payment'),
('11111111-1111-1111-1111-111111111102', current_date - 12, 120000, 'debit', 'business', 'Inventory purchase'),
('11111111-1111-1111-1111-111111111102', current_date - 18, 180000, 'credit', 'salary', 'Business income'),
('11111111-1111-1111-1111-111111111102', current_date - 25, 55000, 'debit', 'utilities', 'Office rent');

-- Anita Desai
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111103', current_date - 1, 95000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111103', current_date - 8, 22000, 'debit', 'shopping', 'Online shopping'),
('11111111-1111-1111-1111-111111111103', current_date - 14, 95000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111103', current_date - 22, 12000, 'debit', 'food', 'Dining');

-- Vikram Singh
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111104', current_date - 4, 85000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111104', current_date - 11, 18000, 'debit', 'entertainment', 'Subscriptions'),
('11111111-1111-1111-1111-111111111104', current_date - 19, 85000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111104', current_date - 26, 9500, 'debit', 'utilities', 'Bills');

-- Meera Patel - doctor, high income
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111105', current_date - 2, 150000, 'credit', 'salary', 'Professional income'),
('11111111-1111-1111-1111-111111111105', current_date - 9, 75000, 'debit', 'medical', 'Equipment purchase'),
('11111111-1111-1111-1111-111111111105', current_date - 16, 150000, 'credit', 'salary', 'Professional income'),
('11111111-1111-1111-1111-111111111105', current_date - 24, 35000, 'debit', 'shopping', 'Personal expenses');

-- Arjun Reddy - existing personal loan
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111106', current_date - 5, 110000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111106', current_date - 5, 25000, 'debit', 'loan', 'Personal loan EMI'),
('11111111-1111-1111-1111-111111111106', current_date - 15, 110000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111106', current_date - 15, 25000, 'debit', 'loan', 'Personal loan EMI');

-- Kavita Nair - medium income
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111107', current_date - 3, 65000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111107', current_date - 10, 8500, 'debit', 'shopping', 'Clothing'),
('11111111-1111-1111-1111-111111111107', current_date - 17, 65000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111107', current_date - 25, 6200, 'debit', 'food', 'Groceries');

-- Suresh Iyer - highest value customer
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111108', current_date - 1, 200000, 'credit', 'salary', 'Executive salary'),
('11111111-1111-1111-1111-111111111108', current_date - 6, 95000, 'debit', 'investment', 'Mutual fund investment'),
('11111111-1111-1111-1111-111111111108', current_date - 13, 200000, 'credit', 'salary', 'Executive salary'),
('11111111-1111-1111-1111-111111111108', current_date - 20, 120000, 'debit', 'business', 'Property payment'),
('11111111-1111-1111-1111-111111111108', current_date - 28, 45000, 'debit', 'travel', 'Business travel');

-- Deepa Gupta - lower income
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111109', current_date - 4, 55000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111109', current_date - 12, 4500, 'debit', 'utilities', 'Bills'),
('11111111-1111-1111-1111-111111111109', current_date - 20, 55000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111109', current_date - 27, 3200, 'debit', 'food', 'Groceries');

-- Rahul Mehta - CA, strong profile
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111110', current_date - 2, 130000, 'credit', 'salary', 'Professional fees'),
('11111111-1111-1111-1111-111111111110', current_date - 8, 55000, 'debit', 'tax', 'Tax payment'),
('11111111-1111-1111-1111-111111111110', current_date - 15, 130000, 'credit', 'salary', 'Professional fees'),
('11111111-1111-1111-1111-111111111110', current_date - 22, 18000, 'debit', 'shopping', 'Personal');

-- Sneha Joshi - low credit score
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111111', current_date - 5, 48000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111111', current_date - 14, 12000, 'debit', 'shopping', 'Online purchases'),
('11111111-1111-1111-1111-111111111111', current_date - 21, 48000, 'credit', 'salary', 'Monthly salary');

-- Amit Verma
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111112', current_date - 3, 90000, 'credit', 'salary', 'Government salary'),
('11111111-1111-1111-1111-111111111112', current_date - 11, 15000, 'debit', 'utilities', 'Bills'),
('11111111-1111-1111-1111-111111111112', current_date - 18, 90000, 'credit', 'salary', 'Government salary'),
('11111111-1111-1111-1111-111111111112', current_date - 26, 8500, 'debit', 'food', 'Groceries');

-- Pooja Shah
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111113', current_date - 4, 78000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111113', current_date - 12, 9500, 'debit', 'shopping', 'Personal'),
('11111111-1111-1111-1111-111111111113', current_date - 19, 78000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111113', current_date - 27, 7200, 'debit', 'food', 'Dining');

-- Nikhil Rao - sales director, large transactions
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111114', current_date - 2, 140000, 'credit', 'salary', 'Monthly salary + bonus'),
('11111111-1111-1111-1111-111111111114', current_date - 7, 62000, 'debit', 'travel', 'Client meetings'),
('11111111-1111-1111-1111-111111111114', current_date - 14, 140000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111114', current_date - 21, 55000, 'debit', 'business', 'Team expenses');

-- Lakshmi Venkat - existing loan
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111115', current_date - 5, 72000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111115', current_date - 5, 18000, 'debit', 'loan', 'Loan EMI'),
('11111111-1111-1111-1111-111111111115', current_date - 15, 72000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111115', current_date - 15, 18000, 'debit', 'loan', 'Loan EMI');

-- Harish Malhotra - real estate, high value
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111116', current_date - 3, 160000, 'credit', 'salary', 'Commission income'),
('11111111-1111-1111-1111-111111111116', current_date - 8, 75000, 'debit', 'business', 'Marketing spend'),
('11111111-1111-1111-1111-111111111116', current_date - 15, 160000, 'credit', 'salary', 'Commission income'),
('11111111-1111-1111-1111-111111111116', current_date - 22, 90000, 'debit', 'investment', 'Property deposit');

-- Divya Krishnan
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111117', current_date - 4, 88000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111117', current_date - 11, 14000, 'debit', 'shopping', 'Electronics'),
('11111111-1111-1111-1111-111111111117', current_date - 18, 88000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111117', current_date - 25, 8500, 'debit', 'food', 'Groceries');

-- Manoj Tiwari - borderline credit
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111118', current_date - 6, 62000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111118', current_date - 13, 5500, 'debit', 'utilities', 'Bills'),
('11111111-1111-1111-1111-111111111118', current_date - 20, 62000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111118', current_date - 28, 4200, 'debit', 'food', 'Groceries');

-- Ritu Agarwal - recently contacted
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111119', current_date - 1, 105000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111119', current_date - 9, 22000, 'debit', 'shopping', 'Personal'),
('11111111-1111-1111-1111-111111111119', current_date - 16, 105000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111119', current_date - 24, 11000, 'debit', 'utilities', 'Bills');

-- Sanjay Pillai - do not contact, retired
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111120', current_date - 10, 45000, 'credit', 'pension', 'Pension credit'),
('11111111-1111-1111-1111-111111111120', current_date - 15, 8500, 'debit', 'medical', 'Medical expenses'),
('11111111-1111-1111-1111-111111111120', current_date - 25, 45000, 'credit', 'pension', 'Pension credit'),
('11111111-1111-1111-1111-111111111120', current_date - 28, 5200, 'debit', 'utilities', 'Bills');

-- Additional transactions to reach 100+
insert into transactions (customer_id, transaction_date, amount, transaction_type, category, description) values
('11111111-1111-1111-1111-111111111101', current_date - 28, 120000, 'credit', 'salary', 'Monthly salary credit'),
('11111111-1111-1111-1111-111111111102', current_date - 32, 180000, 'credit', 'salary', 'Business income'),
('11111111-1111-1111-1111-111111111103', current_date - 28, 95000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111104', current_date - 33, 85000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111105', current_date - 31, 150000, 'credit', 'salary', 'Professional income'),
('11111111-1111-1111-1111-111111111108', current_date - 35, 200000, 'credit', 'salary', 'Executive salary'),
('11111111-1111-1111-1111-111111111110', current_date - 29, 130000, 'credit', 'salary', 'Professional fees'),
('11111111-1111-1111-1111-111111111114', current_date - 28, 140000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111116', current_date - 29, 160000, 'credit', 'salary', 'Commission income'),
('11111111-1111-1111-1111-111111111119', current_date - 31, 105000, 'credit', 'salary', 'Monthly salary'),
('11111111-1111-1111-1111-111111111101', current_date - 35, 55000, 'debit', 'travel', 'Vacation booking'),
('11111111-1111-1111-1111-111111111102', current_date - 38, 95000, 'debit', 'investment', 'Stock purchase'),
('11111111-1111-1111-1111-111111111108', current_date - 38, 75000, 'debit', 'insurance', 'Premium payment'),
('11111111-1111-1111-1111-111111111110', current_date - 35, 42000, 'debit', 'investment', 'FD renewal'),
('11111111-1111-1111-1111-111111111114', current_date - 28, 68000, 'debit', 'business', 'Conference expenses'),
('11111111-1111-1111-1111-111111111116', current_date - 32, 52000, 'debit', 'travel', 'Site visits'),
('11111111-1111-1111-1111-111111111103', current_date - 28, 8500, 'debit', 'utilities', 'Bills'),
('11111111-1111-1111-1111-111111111107', current_date - 32, 7800, 'debit', 'entertainment', 'Streaming'),
('11111111-1111-1111-1111-111111111112', current_date - 35, 11000, 'debit', 'medical', 'Health checkup'),
('11111111-1111-1111-1111-111111111117', current_date - 32, 6500, 'debit', 'utilities', 'Bills');
