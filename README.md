# 📝 To-Do Manager (Salesforce LWC Project)

A simple yet powerful **To-Do Manager** built on Salesforce using **Lightning Web Components (LWC)**.  
This project demonstrates how to create, manage, and track tasks with an intuitive UI, showcasing interactive Salesforce development skills.  

---

## 🚀 Features Implemented

- **Create Tasks**  
  - Enter a task name and select a due date.  
  - If no date is selected, the **current date (today)** is automatically assigned.  

- **Auto Sorting of Incomplete Tasks**  
  - Newly added tasks are sorted based on the **nearest upcoming date**.  
  - Ensures that the most relevant tasks always appear at the top.  

- **Move to Completed Tasks**  
  - Clicking the ✅ button moves the task from **Incomplete** to **Completed** section.  

- **Delete Tasks**  
  - Clicking the 🗑️ button removes a task permanently from the list.  

- **Prevent Duplicate Tasks**  
  - If the same task is added again, a user-friendly alert (`Task already exists`) is displayed.  

- **Responsive UI**  
  - Built using **Lightning Cards** for a clean and modern Salesforce UI.  

---

## 📸 Screenshots

### 1. Create a Task  
Users can enter task details and assign a due date.  
<img width="1440" height="387" alt="Screenshot 2025-10-04 at 9 08 13 PM" src="https://github.com/user-attachments/assets/38e8c476-3f6a-44d6-b7d7-21d12dcfa25c" />


---

### 2. Add Task with Date Picker  
Select the task date using the Lightning date picker component.  
<img width="1437" height="647" alt="Screenshot 2025-10-04 at 9 08 29 PM" src="https://github.com/user-attachments/assets/974d6482-f7d7-4e37-8d05-c0f59c93010d" />


---

### 3. Incomplete Task Section  
Tasks are added to **Incomplete Tasks** with options to mark complete ✅ or delete 🗑️.  
<img width="1427" height="373" alt="Screenshot 2025-10-04 at 9 08 42 PM" src="https://github.com/user-attachments/assets/652f929e-3022-4bbe-9b90-cbce0f4ca7b9" />


---

### 4. Completed Task Section  
Once marked complete, tasks appear under the **Completed Task** section.  
<img width="1440" height="419" alt="Screenshot 2025-10-04 at 9 08 50 PM" src="https://github.com/user-attachments/assets/fcd6e3b2-fb56-4504-b3ab-5c487d13d609" />


---

### 5. Duplicate Task Validation  
Adding a duplicate task shows an error message:  
<img width="1433" height="598" alt="image" src="https://github.com/user-attachments/assets/df830021-4d4c-4ae5-92f7-d8987a9ae80b" />

---

## 🛠️ Tech Stack

- **Salesforce Platform**
- **Lightning Web Components (LWC)**

- **HTML, CSS, JavaScript**

---

## 🎯 What This Project Demonstrates

- Strong understanding of **LWC component design**.  
- Use of **dynamic UI rendering** in Salesforce.  
- Real-world handling of **validation and error messages**.  
- Skills in **user experience design** within Salesforce.  

---

## 📌 How to Use

1. Clone this repo into your Salesforce DX project.  
2. Deploy the LWC component (`To_Do_Manager`) to your org.  
3. Add the component to a Lightning App Page.  
4. Start managing your tasks! 🎉  

---

## 👤 Author

**Shahid Rizvi**  
🔗 [GitHub Profile](https://github.com/shahid-sfdc)

---
