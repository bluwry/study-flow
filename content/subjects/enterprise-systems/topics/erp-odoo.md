---
id: erp-odoo
title: ERP and the Odoo ERP (chapter 3)
lang: en
minutes: 30
tags: [erp, odoo, modules, architecture]
prereqs: [enterprise-and-is]
sources:
  - title: Chapitre 3, ERP et l’ERP Odoo
    url: https://drive.google.com/file/d/1S718bZRXGta_E7uf2ZI1DX9xY8JuwrjK/view
  - title: Résumé du cours, questions-réponses
    url: https://drive.google.com/file/d/1bIqH3lM0ookr7RY9keSttvBhhNSWPscG/view
  - title: TP 1, ERP (Odoo)
    url: https://drive.google.com/file/d/1SuGxLRCqz30YPq9p65WjAfTvufgSWyzy/view
  - title: TP 2, systèmes ERP
    url: https://drive.google.com/file/d/1zb6ErR40ZB8rweq6VnPEFhcw5p7Y0FI3/view
---

## Learn

### Definition

**ERP** means **Enterprise Resource Planning**. In French it is a **PGI** (Progiciel de Gestion Intégré). It is defined as **a group of functional modules linked to a single database**.

It manages all the operational processes of a company by integrating several management functions: orders, stock, payroll, accounting. The ERP is the **backbone** of the company.

### Two fundamental principles

1. Build **independent but fully compatible modules** on **one single, shared database**.
2. Use a **workflow engine**: when a piece of data is recorded, it is propagated automatically to the modules that need it, following predefined rules.

<figure class="fig">
<svg viewBox="0 0 340 282" role="img" aria-label="ERP modules around one database">
<path class="f-conn" d="M170,136 L170.0,32.0"/>
<path class="f-conn" d="M170,136 L270.1,71.2"/>
<path class="f-conn" d="M170,136 L294.8,159.1"/>
<path class="f-conn" d="M170,136 L225.5,229.7"/>
<path class="f-conn" d="M170,136 L114.5,229.7"/>
<path class="f-conn" d="M170,136 L45.2,159.1"/>
<path class="f-conn" d="M170,136 L69.9,71.2"/>
<rect class="f-a" x="130" y="15" width="80" height="34" rx="8"/>
<text class="f-m" x="170" y="38">Sales</text>
<rect class="f-a" x="230" y="54" width="80" height="34" rx="8"/>
<text class="f-m" x="270" y="77">Purchases</text>
<rect class="f-a" x="255" y="142" width="80" height="34" rx="8"/>
<text class="f-m" x="295" y="165">Finance</text>
<rect class="f-a" x="186" y="213" width="80" height="34" rx="8"/>
<text class="f-m" x="226" y="236">CRM</text>
<rect class="f-a" x="74" y="213" width="80" height="34" rx="8"/>
<text class="f-m" x="114" y="236">Projects</text>
<rect class="f-a" x="5" y="142" width="80" height="34" rx="8"/>
<text class="f-m" x="45" y="165">Analysis</text>
<rect class="f-a" x="30" y="54" width="80" height="34" rx="8"/>
<text class="f-m" x="70" y="77">Mail</text>
<path class="f-g" d="M108,110 L108,162 A62,12 0 0 0 232,162 L232,110"/>
<ellipse class="f-g" cx="170" cy="110" rx="62" ry="12"/>
<text class="f-b f-xs f-ink" x="170" y="140">Single</text>
<text class="f-b f-xs f-ink" x="170" y="155">database</text>
<text class="f-xs" x="170" y="276">workflow engine spreads each entry</text>
</svg>
</figure>
<p class="caption">The chapter's picture of an ERP: every module is plugged into the same database. Data typed in one module is seen by all the others.</p>

### Three-tier architecture

The ERP is client-server on three levels:

| Level | Role |
| --- | --- |
| **Presentation** | The user interface. Depends on the user's operating system |
| **Applications** | The information processing functions |
| **Database** | Manages the large volumes of data the company keeps |

<figure class="fig">
<svg viewBox="0 0 340 196" role="img" aria-label="Three-tier client-server architecture">
<rect class="f-box" x="30" y="4" width="280" height="50" rx="8"/>
<text class="f-b" x="170" y="26">Presentation</text>
<text class="f-xs" x="170" y="45">user interface, depends on the OS</text>
<path class="f-line" d="M150,54 L150.0,60.0"/>
<polygon class="f-head" points="150,70 144.5,60.0 155.5,60.0"/>
<path class="f-line" d="M190,70 L190.0,64.0"/>
<polygon class="f-head" points="190,54 195.5,64.0 184.5,64.0"/>
<rect class="f-a" x="30" y="70" width="280" height="50" rx="8"/>
<text class="f-b" x="170" y="92">Applications</text>
<text class="f-xs" x="170" y="111">processing of the information</text>
<path class="f-line" d="M150,120 L150.0,126.0"/>
<polygon class="f-head" points="150,136 144.5,126.0 155.5,126.0"/>
<path class="f-line" d="M190,136 L190.0,130.0"/>
<polygon class="f-head" points="190,120 195.5,130.0 184.5,130.0"/>
<rect class="f-g" x="30" y="136" width="280" height="50" rx="8"/>
<text class="f-b" x="170" y="158">Database</text>
<text class="f-xs" x="170" y="177">the large volumes of data</text>
</svg>
</figure>
<p class="caption">The user only touches the presentation tier. The data lives in one place, at the bottom.</p>

### What makes an ERP different

- A set of modules covering the needs of the company in all areas (production, finance, HR…).
- One single, shared database.
- Dependencies between processes in different areas are handled **automatically**.
- **Modularity**: install only what you need. Installed modules fit together and work together.
- Information shared in **real time**.

Before ERP, the same information was typed into several programs. That wasted time, caused typing errors and left inconsistent data that could not be analysed. With an ERP, information is entered **once** and spread to every department that needs it. Everyone sees the same version, in real time.

### Advantages

- **Integrity and uniqueness** of the IS: no redundant information.
- **Consistency**: all users work with the same information.
- **Real-time updates**, propagated to the modules concerned.
- **Better coordination** between departments and better process follow-up.
- **Lower costs**: one system is easier to maintain and to train on.
- **Stock control**, important because stock is expensive.
- **Financial follow-up** and management control.
- **Security**: centralised security policies, every transaction traceable.
- Multilingual tools, BI extensions, reliability (already tested), scalability.

ERPs were first for large companies, but now reach SMEs (PME/PMI).

### Two types of ERP

| Type | Cost | Examples |
| --- | --- | --- |
| **Proprietary** | A licence must be bought | SAP, Oracle, Sage, Microsoft Dynamics NAV |
| **Open source** | No licence cost, but count maintenance and technical support | Odoo, Compiere, Openbravo, ERP5 |

### Odoo

**Odoo** (formerly **OpenERP** and **Tiny ERP**) was founded in **2005** in **Belgium** by **Fabien Pinckaers**. It is an open-source ERP that integrates operational and management data in one database, reached through a **web interface**. It has about 260 official modules and 7300 community modules, and over two million users.

Its technical architecture has three components:

| Component | Role |
| --- | --- |
| **odoo-server** | The server. Stores data in a **PostgreSQL** database |
| **odoo-client** | The client installed on the user's terminal |
| **odoo-web** | The web server, for use from a browser |

<figure class="fig">
<svg viewBox="0 0 340 311" role="img" aria-label="How the Odoo parts talk to each other">
<path class="f-line" d="M86.0,37.0 L86.0,88.0"/>
<polygon class="f-head" points="86.0,97.0 80.0,86.0 92.0,86.0"/>
<path class="f-line" d="M254.0,37.0 L222.1,171.2"/>
<polygon class="f-head" points="220.0,180.0 216.7,167.9 228.4,170.7"/>
<path class="f-line" d="M86.0,130.0 L124.1,173.2"/>
<polygon class="f-head" points="130.0,180.0 118.2,175.7 127.2,167.8"/>
<path class="f-line" d="M170.0,230.0 L170.0,265.0"/>
<polygon class="f-head" points="170.0,274.0 164.0,263.0 176.0,263.0"/>
<text class="f-c f-halo" x="94" y="72.0">HTTP/HTTPS</text>
<text class="f-c f-halo" x="250" y="97.0">XML-RPC</text>
<rect class="f-box" x="11" y="4" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="25.4">Web browser</text>
<rect class="f-box" x="179" y="4" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="25.4">odoo-client</text>
<rect class="f-a" x="11" y="97" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="118.4">odoo-web</text>
<rect class="f-a" x="85" y="180" width="170" height="50" rx="6"/>
<text class="f-s f-ink f-b" x="170" y="201.4">odoo-server</text>
<text class="f-s f-ink" x="170" y="218.4">ORM</text>
<rect class="f-g" x="85" y="274" width="170" height="33" rx="18"/>
<text class="f-s f-ink" x="170" y="295.4">PostgreSQL</text>
</svg>
</figure>
<p class="caption">Clients talk to the server, which stores everything in PostgreSQL through an ORM.</p>

A **module** is a folder with a predefined structure. It holds **Python code** (business objects, the ORM, workflows, wizards, reports) and **XML files** (views, menus, actions, data, demo). Views can be form, tree (list), graph, calendar, Gantt or diagram.

<figure class="fig">
<svg viewBox="0 0 340 222" role="img" aria-label="Structure of an Odoo module">
<path class="f-hol" d="M4,26 L4,218 L336,218 L336,26 L196,26 L182,8 L18,8 L4,26 Z"/>
<text class="f-b f-xs" x="98" y="22">Module = one folder</text>
<rect class="f-a" x="16" y="40" width="146" height="166" rx="8"/>
<text class="f-b f-m" x="89" y="62">Python code</text>
<text class="f-xs" x="89" y="88">business objects</text>
<text class="f-xs" x="89" y="108">ORM, workflows</text>
<text class="f-xs" x="89" y="128">wizards</text>
<text class="f-xs" x="89" y="148">reports</text>
<rect class="f-p" x="178" y="40" width="146" height="166" rx="8"/>
<text class="f-b f-m" x="251" y="62">XML files</text>
<text class="f-xs" x="251" y="88">views: form, tree,</text>
<text class="f-xs" x="251" y="108">graph, calendar,</text>
<text class="f-xs" x="251" y="128">Gantt, diagram</text>
<text class="f-xs" x="251" y="148">menus, actions</text>
<text class="f-xs" x="251" y="168">data, demo</text>
</svg>
</figure>
<p class="caption">Python holds the logic, XML holds what the user sees. Every Odoo module has this same structure.</p>

### Using Odoo

- Create an account on odoo.com, then create a database and open the apps.
- **Install an app**: home menu, Applications, pick the app, Install, then Confirm.
- **Import**: in the app, Favourites, then Import records. **Export**: list view, select, Export all.
- **Contacts**: Create, choose Individual or Company, fill in, Save.

**CRM** (Customer Relationship Management, GRC in French) centralises every interaction with clients: **leads** (pistes), **qualified leads** (prospects) and existing clients. Its **pipeline** moves each opportunity through stages (New, Qualified, Proposition…) until it is won.

### The sales and purchase flows

<figure class="fig">
<svg viewBox="0 0 340 378" role="img" aria-label="The sales and purchase flows in Odoo">
<text class="f-b" x="144" y="18">Sales</text>
<text class="f-b" x="274" y="18">Purchases</text>
<text class="f-xs f-l" x="2" y="47.5">CRM</text>
<text class="f-xs f-l" x="2" y="62.5">Purchases</text>
<rect class="f-a" x="82" y="28" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="55">Opportunity</text>
<path class="f-line" d="M144,72 L144.0,76.0"/>
<polygon class="f-head" points="144,86 138.5,76.0 149.5,76.0"/>
<rect class="f-p" x="212" y="28" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="47">Request for</text>
<text class="f-xs" x="274" y="64">quotation</text>
<path class="f-line" d="M274,72 L274.0,76.0"/>
<polygon class="f-head" points="274,86 268.5,76.0 279.5,76.0"/>
<text class="f-xs f-l" x="2" y="105.5">Sales</text>
<text class="f-xs f-l" x="2" y="120.5">Purchases</text>
<rect class="f-a" x="82" y="86" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="105">Quotation</text>
<text class="f-xs" x="144" y="122">→ sales order</text>
<path class="f-line" d="M144,130 L144.0,134.0"/>
<polygon class="f-head" points="144,144 138.5,134.0 149.5,134.0"/>
<rect class="f-p" x="212" y="86" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="113">Purchase order</text>
<path class="f-line" d="M274,130 L274.0,134.0"/>
<polygon class="f-head" points="274,144 268.5,134.0 279.5,134.0"/>
<text class="f-xs f-l" x="2" y="171.0">Inventory</text>
<rect class="f-a" x="82" y="144" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="171">Delivery order</text>
<path class="f-line" d="M144,188 L144.0,192.0"/>
<polygon class="f-head" points="144,202 138.5,192.0 149.5,192.0"/>
<rect class="f-p" x="212" y="144" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="171">Receipt</text>
<path class="f-line" d="M274,188 L274.0,192.0"/>
<polygon class="f-head" points="274,202 268.5,192.0 279.5,192.0"/>
<text class="f-xs f-l" x="2" y="229.0">Invoicing</text>
<rect class="f-a" x="82" y="202" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="221">Invoice</text>
<text class="f-xs" x="144" y="238">draft → posted</text>
<path class="f-line" d="M144,246 L144.0,250.0"/>
<polygon class="f-head" points="144,260 138.5,250.0 149.5,250.0"/>
<rect class="f-p" x="212" y="202" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="221">Vendor bill</text>
<text class="f-xs" x="274" y="238">draft → posted</text>
<path class="f-line" d="M274,246 L274.0,250.0"/>
<polygon class="f-head" points="274,260 268.5,250.0 279.5,250.0"/>
<text class="f-xs f-l" x="2" y="287.0">Invoicing</text>
<rect class="f-a" x="82" y="260" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="287">Payment</text>
<path class="f-line" d="M144,304 L144.0,308.0"/>
<polygon class="f-head" points="144,318 138.5,308.0 149.5,308.0"/>
<rect class="f-p" x="212" y="260" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="287">Payment</text>
<path class="f-line" d="M274,304 L274.0,308.0"/>
<polygon class="f-head" points="274,318 268.5,308.0 279.5,308.0"/>
<text class="f-xs f-l" x="2" y="345.0">Accounting</text>
<rect class="f-g" x="82" y="318" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="345">Journal entry</text>
<rect class="f-g" x="212" y="318" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="345">Journal entry</text>
</svg>
</figure>
<p class="caption">Read each column downwards. The two flows mirror each other: delivery on the sales side, receipt on the purchase side, and both end with a payment and a journal entry.</p>

- A **quotation** is made when a commercial proposal is accepted. It is emailed to the client, then confirmed into a sales order, which allows delivery.
- The **invoice** is created once the quotation is confirmed. It is confirmed and posted after delivery and payment. The opportunity is then paid and won.
- A **down payment** (acompte) can be invoiced before the final invoice, as a percentage or a fixed amount, from the confirmed quotation.

Purchases follow the mirror path: request for quotation → purchase order → receipt → invoice → payment → accounting entry.

<details><summary>Check yourself</summary>

Why does a single database matter more than the number of modules?

Because it is what lets data be entered once and shared everywhere in real time, without redundancy or inconsistency.

</details>

### In the TPs: the same flows, click by click

TP 1 and TP 2 make you run these flows yourself. The TP calls every client, supplier or employee a **partner**: any third party in relation with the company.

| Task | Menu path in the TP |
| --- | --- |
| Create a client | Sales > Orders > Customers > Create |
| Create a supplier | Purchase > Orders > Vendors > Create, or Accounting > Vendors > Create |
| Create a product | Purchase, Sales or Inventory > Products > Create |
| Request for quotation | Purchase > Orders > Requests for quotation > Create, then send by email |
| Purchase order | Purchase > Orders > Purchase orders > Create > Confirm order |
| Receive the goods | Inventory > Receipts to process > pick the reference > type the quantity in Done > Validate |
| Vendor bill | Purchase > Orders > Purchase orders > pick the order > Create bill > Confirm |
| Pay the vendor | Accounting > Vendor bills > the bill > Register payment > Create payment |
| Sales quotation | Sales > Orders > Quotations > Create > Save, then send by email |
| Sales order | Confirm the quotation (or Sales > Orders > Orders > Create) |
| Deliver | Inventory > Deliveries to process > pick the delivery order > Validate |
| Customer invoice | Sales > Orders > pick the order > Create invoice > Confirm |
| Customer payment | Accounting > Customers > Customer invoices > the invoice > Register payment > Create payment |

Three details the TPs stress:

- A product has a **type**: consumable, storable or service. The product form also says whether it can be sold and bought, its sale price, its cost, its supplier and its minimum stock.
- If fewer items arrive than ordered, Odoo offers to create a **backorder** (reliquat) for the rest. The same works for a partial delivery.
- An invoice is created as a **draft** (brouillon). It counts only once it is **confirmed** (validated), and it is paid when a payment is registered.

<details><summary>Check yourself: in TP 2 you sell 20 chairs at 100.00 each, with 20% VAT. What does the quotation show?</summary>

Untaxed amount 20 × 100 = 2,000.00. VAT 20% of 2,000 = 400.00. Total 2,400.00.

</details>

### Worked example: follow one sale through Odoo

**Task** (exam style): Café Atlas is interested in 10 coffee machines at 1,200 DT each. Trace the sale in Odoo from the first contact to the accounting entry. The client pays a 30% down payment. Say how much it is, and what remains on the final invoice.

**Step 1: the CRM.** The first contact is a **lead** (piste). Once the sales rep checks the interest is real, it becomes a **qualified lead** (prospect). It moves through the pipeline stages: New, Qualified, Proposition.

**Step 2: the quotation.** The commercial proposal is accepted, so the rep makes a **quotation** (devis) for 10 × 1,200 = **12,000 DT** and emails it to the client.

**Step 3: the sales order.** The client agrees. The quotation is **confirmed** and becomes a **sales order**. That allows the delivery.

**Step 4: the down payment.** From the confirmed quotation, the rep invoices a **down payment** of 30%: 12,000 × 0.30 = **3,600 DT**.

**Step 5: delivery, invoice, payment.** The machines are delivered. The final invoice shows 12,000 − 3,600 = **8,400 DT** still to pay. It is confirmed and posted after delivery and payment.

**Step 6: the accounting entry.** The payment produces the **accounting entry**, and the opportunity is marked won.

Every step reads and writes the **same database**. The client typed in the CRM is the client on the invoice. Nobody types it twice.

**Answer:** opportunity, quotation (12,000 DT), sales order, down payment (3,600 DT), delivery, final invoice (8,400 DT), payment, accounting entry.

### Common mistakes

- **Defining an ERP as "many modules".** The key is the **single database** shared by the modules.
- **Forgetting the workflow engine.** It is the second principle: a recorded piece of data is propagated to the other modules automatically.
- **Mixing up the three tiers and Odoo's three components.** The tiers are presentation, applications, database. Odoo's components are odoo-server, odoo-client and odoo-web.
- **Naming the wrong database for Odoo.** odoo-server stores its data in PostgreSQL.
- **Saying open source means free.** There is no licence cost, but maintenance and support still cost money.
- **Swapping quotation and sales order.** The quotation comes first. Once confirmed, it becomes the sales order.
- **Putting the receipt in the sales flow.** Receipt belongs to purchases. Sales have a delivery.

### In one sentence

An ERP is compatible modules on one shared database with a workflow engine that spreads each entry, and Odoo is an open-source ERP built on PostgreSQL.

## Learn (beginner)

### What you will be able to do

- Define an ERP and give its two founding principles.
- Explain why one shared database matters.
- Tell the three tiers from Odoo's three components.
- Give examples of proprietary and open-source ERPs.
- Write the sales and purchase flows of Odoo in order.

### Step 1: one database for the whole company

Imagine a school where the secretary, the accountant and the library each keep their own list of students. A student changes address and only one list is updated. Now the lists disagree.

An **ERP** (Enterprise Resource Planning, **PGI** in French) fixes this. It is **a group of functional modules linked to a single database**. Sales, stock, accounting and payroll all read and write the same data. It is the **backbone** of the company.

<details><summary>Try it: what is the French name of an ERP?</summary>

PGI, Progiciel de Gestion Intégré.

</details>

### Step 2: the two principles

1. **Independent but fully compatible modules** on **one shared database**.
2. A **workflow engine**: when data is recorded, it is sent automatically to the modules that need it, following set rules.

Example: a confirmed sale tells the stock module to prepare a delivery, without anyone typing it again.

<details><summary>Try it: which part of an ERP spreads new data to the other modules?</summary>

The workflow engine.

</details>

### Step 3: what you gain

Data is entered **once** and shared everywhere in **real time**. Everyone sees the same version. From that come the advantages:

- **integrity and uniqueness**: no duplicate data;
- **consistency**: everyone uses the same information;
- **better coordination** between departments;
- **lower costs**: one system to maintain and to learn;
- **stock control** and **financial follow-up**;
- **security**: central rules, every transaction traceable.

<details><summary>Try it: name the advantage that means "no duplicate information".</summary>

Integrity and uniqueness of the information system.

</details>

### Step 4: three tiers

An ERP is client-server on three levels:

- **Presentation**: the screens the user sees.
- **Applications**: the processing.
- **Database**: the stored data.

<details><summary>Try it: which tier depends on the user's operating system?</summary>

Presentation, the user interface.

</details>

### Step 5: proprietary or open source

| Type | Cost | Examples |
| --- | --- | --- |
| **Proprietary** | Buy a licence | SAP, Oracle, Sage, Microsoft Dynamics NAV |
| **Open source** | No licence, but pay for maintenance and support | Odoo, Compiere, Openbravo, ERP5 |

<details><summary>Try it: is Sage proprietary or open source?</summary>

Proprietary.

</details>

### Step 6: meet Odoo

**Odoo** was founded in **2005** in **Belgium** by **Fabien Pinckaers**. Its old names are **Tiny ERP** and **OpenERP**. It is open source and used through a **web interface**.

Its three components:

- **odoo-server**: the server, which stores the data in **PostgreSQL**;
- **odoo-client**: the client on the user's machine;
- **odoo-web**: the web server, for use from a browser.

A **module** is a folder with **Python** code (business objects, ORM, workflows, reports) and **XML** files (views, menus, actions, data).

<details><summary>Try it: which database does Odoo use?</summary>

PostgreSQL.

</details>

### Step 7: using Odoo

- **Install an app**: home menu, Applications, pick the app, Install, Confirm.
- **Import**: in the app, Favourites, Import records. **Export**: list view, select, Export all.
- **Add a contact**: Create, choose Individual or Company, fill in every field, Save.

The **CRM** keeps every contact with clients. A **lead** becomes a **qualified lead** (prospect), then moves through the **pipeline** stages until it is won.

<details><summary>Try it: what is a qualified lead called in French?</summary>

Un prospect.

</details>

### Step 8: the sales and purchase flows

**Sales:** CRM opportunity → quotation → sales order → delivery → invoice → payment → accounting entry.

**Purchases**, the mirror: request for quotation → purchase order → receipt → invoice → payment → accounting entry.

<figure class="fig">
<svg viewBox="0 0 340 378" role="img" aria-label="The sales and purchase flows in Odoo">
<text class="f-b" x="144" y="18">Sales</text>
<text class="f-b" x="274" y="18">Purchases</text>
<text class="f-xs f-l" x="2" y="47.5">CRM</text>
<text class="f-xs f-l" x="2" y="62.5">Purchases</text>
<rect class="f-a" x="82" y="28" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="55">Opportunity</text>
<path class="f-line" d="M144,72 L144.0,76.0"/>
<polygon class="f-head" points="144,86 138.5,76.0 149.5,76.0"/>
<rect class="f-p" x="212" y="28" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="47">Request for</text>
<text class="f-xs" x="274" y="64">quotation</text>
<path class="f-line" d="M274,72 L274.0,76.0"/>
<polygon class="f-head" points="274,86 268.5,76.0 279.5,76.0"/>
<text class="f-xs f-l" x="2" y="105.5">Sales</text>
<text class="f-xs f-l" x="2" y="120.5">Purchases</text>
<rect class="f-a" x="82" y="86" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="105">Quotation</text>
<text class="f-xs" x="144" y="122">→ sales order</text>
<path class="f-line" d="M144,130 L144.0,134.0"/>
<polygon class="f-head" points="144,144 138.5,134.0 149.5,134.0"/>
<rect class="f-p" x="212" y="86" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="113">Purchase order</text>
<path class="f-line" d="M274,130 L274.0,134.0"/>
<polygon class="f-head" points="274,144 268.5,134.0 279.5,134.0"/>
<text class="f-xs f-l" x="2" y="171.0">Inventory</text>
<rect class="f-a" x="82" y="144" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="171">Delivery order</text>
<path class="f-line" d="M144,188 L144.0,192.0"/>
<polygon class="f-head" points="144,202 138.5,192.0 149.5,192.0"/>
<rect class="f-p" x="212" y="144" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="171">Receipt</text>
<path class="f-line" d="M274,188 L274.0,192.0"/>
<polygon class="f-head" points="274,202 268.5,192.0 279.5,192.0"/>
<text class="f-xs f-l" x="2" y="229.0">Invoicing</text>
<rect class="f-a" x="82" y="202" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="221">Invoice</text>
<text class="f-xs" x="144" y="238">draft → posted</text>
<path class="f-line" d="M144,246 L144.0,250.0"/>
<polygon class="f-head" points="144,260 138.5,250.0 149.5,250.0"/>
<rect class="f-p" x="212" y="202" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="221">Vendor bill</text>
<text class="f-xs" x="274" y="238">draft → posted</text>
<path class="f-line" d="M274,246 L274.0,250.0"/>
<polygon class="f-head" points="274,260 268.5,250.0 279.5,250.0"/>
<text class="f-xs f-l" x="2" y="287.0">Invoicing</text>
<rect class="f-a" x="82" y="260" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="287">Payment</text>
<path class="f-line" d="M144,304 L144.0,308.0"/>
<polygon class="f-head" points="144,318 138.5,308.0 149.5,308.0"/>
<rect class="f-p" x="212" y="260" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="287">Payment</text>
<path class="f-line" d="M274,304 L274.0,308.0"/>
<polygon class="f-head" points="274,318 268.5,308.0 279.5,308.0"/>
<text class="f-xs f-l" x="2" y="345.0">Accounting</text>
<rect class="f-g" x="82" y="318" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="144" y="345">Journal entry</text>
<rect class="f-g" x="212" y="318" width="124" height="44" rx="8"/>
<text class="f-xs f-ink" x="274" y="345">Journal entry</text>
</svg>
</figure>
<p class="caption">Left column for sales, right column for purchases, with the Odoo module of each step on the far left.</p>

A **down payment** can be invoiced from the confirmed quotation, as a percentage or a fixed amount, before the final invoice.

<details><summary>Try it: what comes right after a confirmed quotation in the sales flow?</summary>

The sales order, which allows the delivery.

</details>

### Step 9: the clicks of the TPs

In the TPs, each document has a menu path. You do not need every click, but learn the logic: the document lives in the module of its step.

- Clients are created in **Sales**, suppliers in **Purchase** (or Accounting), products in Purchase, Sales or Inventory.
- Receipts and deliveries are validated in **Inventory**: type the quantity done, then Validate.
- Invoices are created from the order (**Create invoice**), then confirmed. Payments are registered in **Accounting**.
- A product is **consumable**, **storable** or a **service**.
- If part of the goods is missing, Odoo creates a **backorder** (reliquat) for the rest.

<details><summary>Try it: you ordered 10 boxes and only 7 arrive. What do you type, and what does Odoo offer?</summary>

Type 7 in the Done column of the receipt and validate. Odoo offers a backorder for the 3 missing boxes.

</details>

### Exam recipe: "define an ERP and its principles"

1. Definition: functional modules linked to a single database, the backbone of the company. Give the French name PGI.
2. Principle 1: compatible modules on one shared database.
3. Principle 2: a workflow engine that propagates data.
4. Add the result: data entered once, shared in real time, no redundancy.

### Exam recipe: "write the flow"

1. Sales or purchases? Sales has a delivery, purchases have a receipt.
2. Start from the first document: opportunity (sales) or request for quotation (purchases).
3. Write the chain with arrows, and end with payment and the accounting entry.
4. If there is a down payment, compute it from the confirmed quotation's total.

### Exam-style exercise, solved slowly

**Exercise.** A small company keeps sales in one program, stock in a spreadsheet and accounting in another program. It plans to move to Odoo.

1. Give two problems of the current situation and how an ERP solves them.
2. Define an ERP and give its two principles.
3. Is Odoo proprietary or open source? What should the company still budget for?
4. Name Odoo's three components and its database.
5. The company buys 200 boxes from a supplier. Write the purchase flow in Odoo.

**Solution.**

1. **Problems.** The same product is typed in three places, which wastes time and causes typing errors. The three copies end up different, so the figures cannot be analysed. With an ERP, each piece of data is entered once in a single database and shared in real time.

2. **Definition.** An ERP (PGI) is a group of functional modules linked to a single database. Principle 1: independent but compatible modules on one shared database. Principle 2: a workflow engine propagates each recorded piece of data to the modules that need it.

3. **Type.** Odoo is open source, so there is no licence to buy. The company should still budget for maintenance and technical support.

4. **Components.** odoo-server, odoo-client and odoo-web. The data is stored in PostgreSQL.

5. **Purchase flow.** Request for quotation → purchase order → receipt of the 200 boxes → invoice → payment → accounting entry.

**Answer:** duplicate typing and inconsistent data are solved by one shared database. Odoo is open source but needs a support budget, and the purchase goes from request for quotation to accounting entry.

### Remember this

- ERP = PGI = functional modules on one single database.
- Two principles: compatible modules on a shared database, and a workflow engine.
- Three tiers: presentation, applications, database.
- Odoo: 2005, Belgium, Fabien Pinckaers, open source. odoo-server, odoo-client, odoo-web, PostgreSQL.
- Sales: opportunity, quotation, order, delivery, invoice, payment, accounting entry. Purchases: request for quotation, order, receipt, invoice, payment, entry.

## Key points

- ERP = PGI = functional modules on one single database. The backbone of the company.
- Two principles: compatible modules on a shared database, and a workflow engine that propagates data.
- Three tiers: presentation, applications, database.
- Enter once, share everywhere, in real time.
- Proprietary (SAP, Oracle: licence) versus open source (Odoo: no licence, pay support).
- Odoo: 2005, Belgium, Fabien Pinckaers. odoo-server with PostgreSQL, odoo-client, odoo-web.
- Sales: opportunity, quotation, order, delivery, invoice, payment, accounting entry.

## Cards

Q: What does ERP stand for, and its French name?
A: Enterprise Resource Planning. In French: PGI, Progiciel de Gestion Intégré.

Q: Course definition of an ERP?
A: A group of functional modules linked to a single database.

Q: The two fundamental principles of an ERP?
A: Independent but compatible modules on one shared database, and a workflow engine that propagates recorded data to the modules that need it.

Q: The three tiers of ERP architecture?
A: Presentation, applications, database.

Q: What problems did ERPs solve?
A: Repeated typing of the same data, typing errors, and inconsistent data across unconnected programs.

Q: Proprietary versus open-source ERP?
A: Proprietary needs a paid licence (SAP, Oracle). Open source has no licence cost, but maintenance and support must be paid (Odoo).

Q: Who founded Odoo, when and where?
A: Fabien Pinckaers, in 2005, in Belgium. It was called Tiny ERP, then OpenERP.

Q: Odoo's three technical components?
A: odoo-server (data in PostgreSQL), odoo-client, odoo-web.

Q: What does an Odoo module contain?
A: Python code and XML files defining data structures, forms, reports, menus, procedures and dashboards.

Q: What does the CRM module manage?
A: All interactions with leads, qualified prospects and existing clients, with a pipeline of opportunities.

Q: Order of the Odoo sales flow?
A: Opportunity, quotation, sales order, delivery, invoice, payment, accounting entry.

Q: What is a down payment invoice (acompte)?
A: An invoice for part of the amount (percentage or fixed) made from a confirmed quotation, before the final invoice.

Q: In the Odoo TPs, what is a partner?
A: Any third party in relation with the company: a client, a supplier, an employee.

Q: The three product types in Odoo (TP 1)?
A: Consumable, storable and service.

Q: What does Odoo offer when fewer items arrive than ordered?
A: To create a backorder (reliquat) for the missing quantity.

Q: TP path to receive goods from a supplier?
A: Inventory > Receipts to process > pick the reference > type the quantity in Done > Validate.

Q: TP path to invoice a delivered sales order?
A: Sales > Orders > pick the order > Create invoice > Confirm.

## Quiz

### Which database does odoo-server use?
- [ ] MySQL
- [x] PostgreSQL
- [ ] Oracle

### What propagates a recorded piece of data to the other modules?
- [x] The workflow engine
- [ ] The presentation tier
- [ ] The licence
> This is the second fundamental principle.

### Which ERP is open source?
- [ ] SAP
- [ ] Microsoft Dynamics NAV
- [x] Odoo

### In the sales flow, what comes right after the quotation is confirmed?
- [ ] Payment
- [x] Sales order
- [ ] Accounting entry

## Practice

1. A company uses separate programs for sales, stock and accounting. Explain three problems and how an ERP solves them.
   <details><summary>Solution</summary>

   The same client and product data is typed several times, which wastes time. Typing errors make the data differ between programs. Information from unconnected programs is inconsistent, so analysis fails. An ERP keeps one database: data is entered once, spread automatically by the workflow engine, and everyone sees the same version in real time.

   </details>
