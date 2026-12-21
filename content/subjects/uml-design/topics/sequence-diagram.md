---
id: sequence-diagram
title: Sequence diagrams
lang: en
minutes: 25
tags: [uml, sequence, interaction]
prereqs: [use-case-diagram]
sources:
  - title: Conception Orientée Objet, chapitre 4 (diagramme de séquence)
    url: https://drive.google.com/file/d/1rp6lcM-SCqB8PI_0zTlzuvs1TI9Lc4Y0/view
  - title: TD 3 Diagramme de séquence
    url: https://drive.google.com/file/d/18hph5XfCbSXexNTJhhUjK5qggyHt6dgy/view
---

## Learn

A **sequence diagram** shows **how** actors and parts of the system exchange messages over time. It has two main uses:

1. Documenting a use case (functional view).
2. Describing precise interactions between objects (dynamic view).

### Layout

- Each participant has a **lifeline**, a dashed vertical line going down. Time flows downwards.
- Messages are horizontal arrows between lifelines.
- A thin rectangle on a lifeline is an **activation**: the period when the object is working.
- Chapter 4 adds **active** and **passive** objects. An active object starts and controls the flow, so its activation bar runs the whole length. A passive object waits for a message, so its bar appears only while one of its methods runs.

### Kinds of message

| Kind | Arrow | Meaning |
| --- | --- | --- |
| Synchronous | solid line, filled head | the sender waits for the answer (a method call) |
| Asynchronous | solid line, open head | the sender continues at once |
| Return | dashed line | the answer to a synchronous message (optional) |
| Reflexive | arrow back to the same lifeline | an object calls its own method, or recursion |
| Found / lost | from or to a black dot | origin unknown / never received |

### Combined fragments

A fragment is a framed block with a keyword:

- `opt`: runs only if a condition is true.
- `alt`: if / else, with several parts.
- `loop`: repeats while a condition holds.
- `par`: two or more parts that run at the same time, separated by a dashed line (a microwave heats and turns the plate).
- `break`: runs, then leaves the enclosing fragment.
- `ref`: refers to another sequence diagram, like a function call.

The course slides add three rules. An `opt` is the same as an `alt` with one part and no `else`. A part of an `alt` with no guard counts as true, and `else` is true when no other guard is. A single repeated message can be written without a frame as `*[condition] message()`, where the star means "repeat".

An object that stops existing ends with a **cross** at the bottom of its lifeline: that is a destruction.

### Analysis level: actor and system

At analysis level the system is a **black box**. The diagram has the actor and one lifeline for the system:

- messages are named after the use case, they are not real methods;
- arguments are simple data (text, numbers) typed by the user;
- return values are what is displayed.

### Example: withdraw cash

<figure class="fig">
<svg viewBox="0 0 340 442" role="img" aria-label="Withdrawing cash: messages over time">
<circle class="f-ring" cx="52" cy="9" r="7"/>
<path class="f-rule" d="M52,16 V34 M40,23 H64 M42,48 L52,34 L62,48"/>
<text class="f-s" x="52" y="66.9">Customer</text>
<rect class="f-a" x="210" y="14" width="124" height="40" rx="4"/>
<text class="f-b" x="272" y="39.6">System</text>
<path class="f-conn f-dash" d="M52,82 V412 M272,56 V412"/>
<path class="f-line" d="M52,96 L262.0,96.0"/>
<polygon class="f-head" points="270.0,96.0 259.0,102.0 259.0,90.0"/>
<text class="f-c" x="162" y="90.2">insertCard(card)</text>
<path class="f-line f-dash" d="M272,136 L62.0,136.0"/>
<polygon class="f-head" points="54.0,136.0 65.0,130.0 65.0,142.0"/>
<text class="f-c" x="162" y="130.2">askCode</text>
<path class="f-line" d="M52,176 L262.0,176.0"/>
<polygon class="f-head" points="270.0,176.0 259.0,182.0 259.0,170.0"/>
<text class="f-c" x="162" y="170.2">enterCode(code)</text>
<path class="f-line" d="M14,196 H330 V402 H14 Z"/>
<path class="f-hol" d="M14,196 H56 V210 L50,218 H14 Z"/>
<text class="f-c f-b" x="35" y="212.2">alt</text>
<text class="f-c f-acc f-l" x="64" y="213.2">[code correct]</text>
<path class="f-line f-dash" d="M272,240 L62.0,240.0"/>
<polygon class="f-head" points="54.0,240.0 65.0,234.0 65.0,246.0"/>
<text class="f-c" x="162" y="234.2">showMenu</text>
<path class="f-line" d="M52,280 L262.0,280.0"/>
<polygon class="f-head" points="270.0,280.0 259.0,286.0 259.0,274.0"/>
<text class="f-c" x="162" y="274.2">withdraw(amount)</text>
<path class="f-line f-dash" d="M272,320 L62.0,320.0"/>
<polygon class="f-head" points="54.0,320.0 65.0,314.0 65.0,326.0"/>
<text class="f-c" x="162" y="314.2">giveCash</text>
<path class="f-line f-dash" d="M14,340 H330"/>
<text class="f-c f-acc f-l" x="22" y="358.2">[code wrong]</text>
<path class="f-line f-dash" d="M272,384 L62.0,384.0"/>
<polygon class="f-head" points="54.0,384.0 65.0,378.0 65.0,390.0"/>
<text class="f-c" x="162" y="378.2">showError</text>
<text class="f-xs" x="170" y="434.6">time runs downwards</text>
</svg>
</figure>

<p class="caption">An alt block has two parts. Only one of them is executed.</p>

### Design level

Later, the messages inside the system become **operations of the class diagram**. A message from `objA : ClassA` to `objB : ClassB` must be an operation of `ClassB`.

### From a numbered description to a diagram

Exams often give the steps of a use case, numbered, and ask for the sequence diagram. Each step becomes one message, sometimes two. Keep the order of the text: step 1 at the top, the last step at the bottom.

For each step, ask three questions. Who sends? Who receives? What is the message called? A step like "the system checks with the central system that the balance is enough" is a message from the system to the central system, then a return.

### Secondary actors and other systems

The main **actor** starts the use case. A **secondary actor** is another person or system that the system calls during the use case, like a bank or a central server. It gets its own lifeline, on the right.

The actor never talks to the secondary actor directly. The system is in the middle and passes the requests on.

```mermaid
sequenceDiagram
  actor C as Cashier
  participant S as Counter system
  participant B as Central system
  C->>S: enterAccount(number)
  S->>B: checkAccount(number)
  B-->>S: accountValid
  S-->>C: accountAccepted
```

<p class="caption">The cashier talks to the counter system; only the system talks to the central system.</p>

### Guards on fragments

A **guard** is the condition in square brackets that decides whether a part of a fragment runs. Each part of an `alt` has its own guard: `[stock ok]` and `[out of stock]`. Only one part runs.

A `loop` can carry a count or a condition: `loop [5 times]`, `loop [for each loan]`, `loop [while code wrong, at most 3]`. Fragments can be nested: an `opt` inside a `loop` tests something at each turn.

| Words in the text | Fragment |
| --- | --- |
| "if ..." with no "otherwise" | `opt [condition]` |
| "if ... otherwise ...", "either ... or ..." | `alt` with one guard per part |
| "for each", "exactly 5 times", "one at a time" | `loop` |
| "uses the use case X", "see X" | `ref X` |

<details><summary>Check yourself: "you add exactly 5 olives, one at a time". Which fragment, and with what guard?</summary>

A `loop [5 times]` around the two messages that take one olive and put it on the bread. "One at a time" tells you each turn of the loop handles one olive.

</details>

### Objects at design level

At design level each lifeline is an object written `name : Class`, like `p : Loan`. Each message is an operation of the receiver's class, with parentheses: `isLate()`.

An object can call its own operation: the arrow loops back to its lifeline. A **create** message makes a new object; its lifeline starts at that arrow, not at the top.

```mermaid
sequenceDiagram
  participant S as System
  participant M as m : Member
  S->>M: canBorrow()
  M->>M: countLoans()
  M-->>S: yes
  create participant L as l : Loan
  S->>L: new(date, returnDate)
```

<p class="caption">The Loan object appears only when it is created, lower down.</p>

<details><summary>Check yourself: the arrow `checkStock()` goes from the system to `p : Product`. Which class must have `checkStock()`?</summary>

`Product`. The receiver does the work, so the operation belongs to the receiver's class.

</details>

### Interface, manager and data: the layout the teacher uses

Every CSI and DS correction in this course draws a design sequence with the same four kinds of lifeline, from left to right:

1. **The actor**, who types and clicks.
2. **An interface** (`: Interface d'ajout`), the screen the actor sees. The actor only ever talks to the interface.
3. **A manager** (`: Gestionnaire d'ajout`), the controller that checks and decides. The interface passes the request to it.
4. **The data** (`: Médecin`, `: BDUsers`), the stored objects. Only the manager reads or writes them.

```mermaid
sequenceDiagram
  actor A as : Administrateur
  participant I as : Interface d'ajout
  participant G as : Gestionnaire d'ajout
  participant E as : Médecin
  A->>I: 1 : saisir les informations()
  A->>I: 2 : valider()
  I->>G: 3 : demander ajout()
  G->>E: 4 : select()
  E-->>G: 5 : réponse
  alt Non (médecin existe déjà ?)
    G->>E: 6 : insert()
    G->>I: 7 : afficher succès()
  else oui
    G->>I: 8 : afficher message d'erreur()
  end
```

<p class="caption">The actor talks to the interface, the interface to the manager, the manager to the data.</p>

- A new screen that opens (a home page after login) is **created**: its box starts at the arrow that makes it, lower down.
- The CSI 2023 correction draws the same three objects with their UML symbols: a circle with a bar on its left for the interface (*boundary*), a circle with an arrow on top for the manager (*control*), a circle on a line for the data (*entity*). The course slides do not teach these symbols, so a box with the name is enough unless the statement asks for them.
- The 2024 and 2025 corrections send the answer back through the manager and the interface. The 2023 one lets the database answer the actor directly once. Sending it back through the manager is the safer choice.

### Reusing diagrams with ref: the cash machine (chapter 4)

The chapter 4 exercise on a cash machine (DAB) shows `ref` in use. Two use cases, Identification and EditionTicket, already have their own sequence diagrams. The Withdraw diagram does not redraw them: it puts a `ref` frame where each one happens.

```mermaid
sequenceDiagram
  actor C as : Customer
  participant D as : ATM
  actor S as : CentralSystem
  C->>D: requestWithdrawal()
  Note over C,D: ref Identification
  D->>C: askAccount()
  C-->>D: account
  D->>C: askAmount()
  C-->>D: amount
  D->>S: checkBalance()
  S-->>D: authorisation
  D->>C: inform()
  D->>C: askTicket()
  C-->>D: ticket
  alt authorised
    D->>C: returnCard()
    C-->>D: cardTaken
    D->>C: releaseNotes()
    C-->>D: notesTaken
  end
  opt ticket wanted
    Note over C,D: ref EditionTicket
  end
```

<p class="caption">Mermaid has no ref frame, so the two notes stand for the ref frames of the slide. The card is returned before the notes, as the text asks.</p>

The slide writes the last frame as `alt [ticket]` with a single part. By the chapter's own rule, an `alt` with one part and no `else` is an `opt`, so both are accepted.

### Communication diagram (chapter 4)

A **communication diagram** shows the same messages as a sequence diagram, drawn on the links between objects instead of on a time axis. Time is given only by the **numbers** in front of the messages. Before UML 2 it was called a collaboration diagram.

To turn a sequence diagram into a communication diagram, keep the objects. Draw one line for each pair of objects that talk. Write each message on its line, with its number and a small arrow. A message an object sends to itself sits on a loop.

<figure class="fig">
<svg viewBox="0 0 340 292" role="img" aria-label="Communication diagram: numbered messages on the links">
<circle class="f-ring" cx="70" cy="14" r="7"/>
<path class="f-rule" d="M70,21 V38 M58,28 H82 M60,52 L70,38 L80,52"/>
<text class="f-s f-l" x="90" y="36">User</text>
<rect class="f-a" x="20" y="120" width="100" height="36" rx="4"/>
<text class="f-m f-b" x="70" y="143">: Lift</text>
<rect class="f-a" x="236" y="120" width="100" height="36" rx="4"/>
<text class="f-m f-b" x="286" y="143">: Light</text>
<rect class="f-a" x="20" y="252" width="100" height="36" rx="4"/>
<text class="f-m f-b" x="70" y="275">: Door</text>
<path class="f-line" d="M70,58 V120 M120,138 H236 M70,156 V252"/>
<path class="f-line" d="M96,120 C96,84 126,84 120,128"/>
<text class="f-c f-m f-l" x="88" y="78">1: call()</text>
<path class="f-line" d="M80,64 L80,96"/>
<polygon class="f-head" points="80.0,98.0 75.0,87.0 85.0,87.0"/>
<text class="f-c f-m f-l" x="132" y="104">4: move(floor)</text>
<text class="f-c f-m" x="178" y="162">2: switchOn()</text>
<path class="f-line" d="M160,174 L198,174"/>
<polygon class="f-head" points="200.0,174.0 189.0,179.0 189.0,169.0"/>
<text class="f-c f-m f-l" x="88" y="200">3: close()</text>
<text class="f-c f-m f-l" x="88" y="218">5: open()</text>
<path class="f-line" d="M80,186 L80,222"/>
<polygon class="f-head" points="80.0,224.0 75.0,213.0 85.0,213.0"/>
</svg>
</figure>
<p class="caption">The lift scenario of chapter 4, cut to five messages. Read the numbers in order to replay the sequence.</p>

<details><summary>Check yourself: a sequence diagram has 18 messages between 4 objects. How many lines does the communication diagram need?</summary>

One line per pair of objects that exchange at least one message, whatever the number of messages. In the lift example of the slides, 18 messages sit on 3 links plus one loop.

</details>

### Worked example: booking cinema seats

**Task.** A client books seats for a show. 1. The client chooses a show. 2. The system shows the free seats. 3. The client picks seats. 4. For each seat, the system checks it is still free. 5. If all are free, the system asks the bank to take the payment. 6. If the bank accepts, the system creates the booking and confirms it; otherwise it shows "payment refused". 7. If a seat was taken meanwhile, the system shows "seat taken". Draw the design-level sequence diagram with the objects `s : Show` and `b : Booking`.

**Step 1: the lifelines.** Actor `Client`, then `System`, then the object `s : Show`, the external `Bank`, and `b : Booking`, created late.

**Step 2: the plain messages.** Steps 1 to 3 are messages between the client and the system, with returns.

**Step 3: the loop.** "For each seat" gives `loop [for each chosen seat]` around `isFree(seat)` sent to `s`.

**Step 4: the decisions.** Steps 5 and 7 are one choice: all free, or a seat taken. That is an outer `alt`. Inside the "all free" part, step 6 is a second choice: an inner `alt` for the bank's answer.

```mermaid
sequenceDiagram
  actor C as Client
  participant Sys as System
  participant S as s : Show
  participant Bk as Bank
  C->>Sys: chooseShow(id)
  Sys->>S: freeSeats()
  S-->>Sys: list
  Sys-->>C: showSeats(list)
  C->>Sys: pickSeats(seats)
  loop for each chosen seat
    Sys->>S: isFree(seat)
    S-->>Sys: yes or no
  end
  alt all seats free
    Sys->>Bk: takePayment(amount)
    Bk-->>Sys: answer
    alt payment accepted
      create participant B as b : Booking
      Sys->>B: new(show, seats)
      Sys->>S: reserve(seats)
      Sys-->>C: confirmation
    else payment refused
      Sys-->>C: paymentRefused
    end
  else a seat is taken
    Sys-->>C: seatTaken
  end
```

<p class="caption">Two nested alt frames: the outer one for the seats, the inner one for the bank.</p>

**Check the result.** Every numbered step has its arrow, in order. Every arrow to `s` is an operation of `Show`. The booking exists only after the payment is accepted.

### Common mistakes

- **Letting the actor talk to the bank or the central system.** The system sits in the middle and calls the secondary actor.
- **Putting internal method names in an analysis diagram.** At analysis level the system is a black box with messages named after the use case.
- **Forgetting the guards.** Every part of `alt` and every `opt` needs its condition in brackets.
- **Drawing "exactly 5 times" as five copies of the same arrows.** Use one `loop [5 times]`.
- **Drawing arrows upward.** Time always goes down.
- **Naming a design lifeline with the class only.** Write `p : Loan`, the object and its class.

### In one sentence

A sequence diagram turns each step of a scenario into an arrow between lifelines, top to bottom, with `alt`, `opt`, `loop` and `ref` frames.

## Learn (beginner)

### What you will be able to do

- Draw a system sequence diagram from the numbered steps of a use case.
- Add a secondary actor such as a bank or a central system.
- Turn "if", "otherwise", "for each" and "exactly n times" into fragments with guards.
- Draw a design-level diagram where every message is an operation of a class.

### Step 1: lifelines and time

A sequence diagram is a conversation drawn as a ladder. Each **participant** (a person or a part of the system) has a vertical dashed line, its **lifeline**. Time runs from top to bottom.

```mermaid
sequenceDiagram
  actor U as User
  participant S as System
  U->>S: login(id, password)
  S-->>U: welcome
```

Line by line: two participants, the user and the system. First the user sends `login`. Then the system answers `welcome`. The second arrow is lower because it happens later.

<details><summary>Try it: in which order are two arrows read if one is above the other?</summary>

The higher arrow happens first. Time goes down, so you read the diagram from top to bottom.

</details>

### Step 2: a message and its answer

A **message** is a solid arrow from the sender to the receiver. A **synchronous** message means the sender waits for the answer, like a phone call. The answer is a **return**, a dashed arrow going back.

In the diagram of Step 1, `login` is synchronous and `welcome` is its return. An **asynchronous** message has an open arrowhead: the sender carries on without waiting, like a text message.

<details><summary>Try it: the system asks the bank to take a payment and waits for "accepted". Which arrows?</summary>

A solid arrow `takePayment(amount)` from system to bank, then a dashed return `accepted` from bank to system. The system waits, so the call is synchronous.

</details>

### Step 3: the system as a black box

At **analysis level**, you do not open the system. You draw the main actor, one lifeline called `System`, and any **secondary actor** the system calls, like a central server. Messages use plain names from the use case: `enterAmount(100)`.

Rule: the actor talks to the system, and only the system talks to the secondary actor.

```mermaid
sequenceDiagram
  actor C as Cashier
  participant S as System
  participant Z as Central system
  C->>S: askWithdrawal(100)
  S->>Z: checkBalance(account, 100)
  Z-->>S: balanceOk
  S-->>C: giveCash(100)
```

Line by line: the cashier asks for 100. The system checks the balance with the central system and gets "ok". Then it tells the cashier to give the cash.

<details><summary>Try it: where do you put the arrow "the central system debits the account"?</summary>

From the system to the central system (`debit(account, 100)`), with a return. It comes after `balanceOk` and before `giveCash`, as in the text.

</details>

### Step 4: choices with opt and alt

A **fragment** is a frame around some arrows, with a keyword in its corner. A **guard** is the condition in brackets.

- `opt [condition]`: the arrows run only if the condition is true. An "if" with no "otherwise".
- `alt`: two or more parts, each with a guard. Exactly one part runs.

```mermaid
sequenceDiagram
  actor U as User
  participant S as System
  U->>S: enterCode(code)
  alt code correct
    S-->>U: showMenu
  else code wrong
    S-->>U: showError
  end
```

Line by line: the user enters a code. If it is correct, the system shows the menu. Otherwise it shows an error. Never both.

<details><summary>Try it: "if the member is late, the system sends a reminder". opt or alt?</summary>

`opt [member late]`. There is nothing to do otherwise, so there is only one part.

</details>

### Step 5: repeats with loop

`loop` repeats the arrows inside it. Its guard says how many times or until when: `[5 times]`, `[for each loan]`, `[at most 3 tries]`.

```mermaid
sequenceDiagram
  participant M as m : Member
  participant L as l : Loan
  loop for each loan of the member
    M->>L: isLate()
    L-->>M: yes or no
  end
```

Line by line: the member asks each of its loans "are you late?" and gets yes or no. The frame says this happens once per loan.

<details><summary>Try it: "you add 1 or 2 eggs, one at a time". Which fragments?</summary>

An `alt` with two parts. Part `[1 egg]` holds the arrows for one egg. Part `[2 eggs]` holds a `loop [2 times]` around the same arrows.

</details>

### Step 6: opening the box at design level

At **design level**, the system is split into objects. Each lifeline is `name : Class`. Each message is an operation of the receiver's class, so it must exist in the class diagram.

An object can send a message to itself: the arrow loops back. A **create** arrow makes a new object; its lifeline starts at that arrow.

```mermaid
sequenceDiagram
  participant S as System
  participant B as b : Book
  S->>B: isAvailable()
  B-->>S: true
  S->>B: setAvailable(false)
```

Line by line: the system asks the book if it is available, gets true, then marks it unavailable. Both operations belong to the class `Book`.

<details><summary>Try it: "the member's number of borrowed books goes up by one". Which arrow?</summary>

An arrow `incrementBorrowed()` from the system to `m : Member`. It is an operation of `Member`, because the member keeps that number.

</details>

### Step 7: reuse with ref

A `ref` frame stands for another sequence diagram, like calling a function. When the text says "the use case Borrow uses Check delay", draw a `ref Check delay` frame inside Borrow instead of redrawing it.

<details><summary>Try it: why not copy the arrows of Check delay into Borrow?</summary>

It makes the diagram long, and any change must then be made in two places. `ref` points to one shared drawing.

</details>

### Step 8: two more pictures from chapter 4

**par** is a frame whose parts run at the same time. The parts are separated by a dashed line. A microwave heats the plate and turns it at once:

```mermaid
sequenceDiagram
  actor A as Amin
  participant M as m : Microwave
  A->>M: heatDish()
  par heat
    M->>M: heat()
  and turn
    M->>M: turn()
  end
  M-->>A: dish heated
```

Line by line: Amin asks for the dish to be heated. Inside `par`, `heat()` and `turn()` happen together, not one after the other. Then the microwave answers.

A **communication diagram** shows the same messages without a time axis. Each pair of objects that talk gets one line. Each message is written on its line with a number, `1: call()`, `2: switchOn()`, and the numbers give the order.

<details><summary>Try it: in a communication diagram, how do you know which message comes first?</summary>

By its number. There is no time going down the page, so message 1 comes first, then 2, and so on.

</details>

### Exam recipe: system sequence diagram from numbered steps

1. Draw the main actor on the left, `System` in the middle, secondary actors on the right.
2. Take the steps in order. Each step gives one arrow: who sends, who receives, a short name with the data in parentheses.
3. After each request that expects an answer, draw the dashed return.
4. "If ... otherwise ..." gives `alt` with a guard per part. "If" alone gives `opt`.
5. Check: the actor never talks to a secondary actor directly.

### Exam recipe: design-level diagram

1. List the objects the scenario touches, written `name : Class`.
2. For each step, find the object that holds the data. The message goes to it.
3. Name the message as an operation with parentheses: `isLate()`, `setStatus(suspended)`.
4. "For each" gives `loop`; a test inside gives `opt`; a new record gives a create arrow.
5. A reused use case gives `ref`.

### Exam recipe: fragments from the words

1. "if" alone: `opt [condition]`.
2. "if / otherwise", "either / or", "1 or 2": `alt`, one guard per part.
3. "for each", "exactly n", "one at a time": `loop [n times]` or `loop [for each x]`.
4. Errors in the text (out of stock, payment failed): an `alt` with the normal part and the error part.

### Exam-style exercise, solved slowly

**Text.** Draw a sequence diagram for making mint tea. Objects: kettle, teapot, glass, sugar. Fill the kettle and heat it. Put the mint in the teapot, then pour the hot water. You serve exactly 3 glasses, one at a time. For each glass, the guest chooses with or without sugar.

**Decision 1: lifelines.** The person making tea is the actor, `Me`. The four objects each get a lifeline: `Kettle`, `Teapot`, `Glass`, `Sugar`.

**Decision 2: plain messages.** `fill()` and `heat()` go to the kettle. `addMint()` goes to the teapot. Pouring water is `pourWater()` from me to the kettle, which sends `water` to the teapot.

**Decision 3: the loop.** "Exactly 3 glasses, one at a time" gives `loop [3 times]` around serving one glass.

**Decision 4: the choice inside.** "With or without sugar" has nothing to do in the "without" case. So it is an `opt [with sugar]` inside the loop.

```mermaid
sequenceDiagram
  actor Me
  participant K as Kettle
  participant T as Teapot
  participant G as Glass
  participant Su as Sugar
  Me->>K: fill()
  Me->>K: heat()
  Me->>T: addMint()
  Me->>K: pourWater()
  K-->>T: water
  loop 3 times
    Me->>T: serve(glass)
    T-->>G: tea
    opt with sugar
      Me->>Su: take()
      Me->>G: add(sugar)
    end
  end
```

<p class="caption">The opt frame is inside the loop: the sugar question is asked for each glass.</p>

**Check.** Heating comes before pouring, as in the text. The loop runs exactly 3 times. The sugar test is inside the loop because each guest chooses.

### Remember this

- Time goes down; each step of the text is one arrow, in order.
- The actor talks to the system; the system talks to secondary actors.
- "if" gives `opt`, "if / otherwise" gives `alt`, "for each" or "n times" gives `loop`, "uses" gives `ref`.
- Every fragment part has a guard in brackets.
- At design level, a message to `b : B` is an operation of class `B`.
- `par` means at the same time; a communication diagram gives the order by numbers.

## Key points

- Participants have lifelines. Time goes down.
- Synchronous messages wait for a return. Asynchronous ones do not.
- Activation boxes show when an object is working.
- Fragments: `opt`, `alt`, `loop`, `par`, `break`, `ref`.
- Analysis level: actor and system only, informal messages named after the use case.
- At design level a message to ClassB is an operation of ClassB.

## Cards

Q: What does a sequence diagram show?
A: The messages exchanged between participants, in time order.

Q: What is a lifeline?
A: The vertical dashed line that represents one participant over time.

Q: Synchronous versus asynchronous message?
A: A synchronous sender waits for the return. An asynchronous sender continues at once.

Q: What is the dashed arrow?
A: A return message.

Q: Which fragment is an if/else?
A: `alt`.

Q: Which fragment repeats a block?
A: `loop`.

Q: What does `ref` do?
A: It refers to another sequence diagram, like a function call.

Q: Where does the operation of a message belong?
A: To the class of the receiver.

Q: Who talks to a secondary actor such as a bank or a central system?
A: Only the system. The main actor talks to the system, which passes the request on.

Q: What is a guard in a fragment?
A: The condition in square brackets that decides whether that part of the fragment runs.

Q: "Exactly 5 olives, one at a time": which fragment?
A: `loop [5 times]` around the messages for one olive.

Q: How is a design-level lifeline written?
A: `name : Class`, for example `p : Loan`.

Q: Where does the lifeline of an object created during the scenario start?
A: At the create message, not at the top of the diagram.

Q: Analysis level versus design level?
A: Analysis: actor, system as a black box and secondary actors, plain messages. Design: objects of the class diagram, messages are their operations.

Q: Which fragment shows parts that run at the same time?
A: `par`, with one part per parallel flow, separated by dashed lines.

Q: In a communication diagram, what gives the order of the messages?
A: The number written in front of each message: there is no time axis.

Q: Active object versus passive object?
A: An active object starts and controls the flow; its activation runs the whole length. A passive object works only while one of its methods is called.

## Quiz

### Which fragment runs only if a condition is true, with no else?
- [ ] `alt`
- [x] `opt`
- [ ] `loop`
> `opt` is an optional block.

### A sender continues its work without waiting. Which message?
- [ ] Synchronous
- [x] Asynchronous
- [ ] Return
> An asynchronous message does not block the sender.

### In which direction does time go?
- [ ] Left to right
- [x] Top to bottom
- [ ] Bottom to top
> Lifelines are vertical, and time flows down them.

### A message goes from `a : A` to `b : B`. Which class has the operation?
- [ ] `A`
- [x] `B`
- [ ] Both
> The receiver does the work.

## Practice

1. Draw the scenario "customer enters a wrong code".
   <details><summary>Solution</summary>

   Customer sends `insertCard`. System returns `askCode`. Customer sends `enterCode(code)`. In an `alt` block, the "wrong" branch shows `showError`.

   </details>

2. How do you show "ask the code at most 3 times"?
   <details><summary>Solution</summary>

   Wrap the `askCode` and `enterCode` messages in a `loop` fragment with the condition "fewer than 3 failures".

   </details>

3. Numbered steps of "withdraw cash at the counter": 1. the cashier enters the account number; 2. the application checks the account with the central system; 3. the cashier asks for a withdrawal of 200; 4. the application asks the central system whether the balance is enough; 5. the central system debits the account; 6. the application tells the cashier to hand over 200. Draw the system sequence diagram, then add the case "balance too low".
   <details><summary>Solution</summary>

   Lifelines: `Cashier`, `System`, `Central system`. Arrows in order: `enterAccount(n)`; `checkAccount(n)` to the central system and its return; `askWithdrawal(200)`; `checkBalance(n, 200)` and its return; `debit(n, 200)` and its return; `giveCash(200)` back to the cashier. For the error case, put steps 5 and 6 in an `alt [balance ok]` part, and add an `[balance too low]` part with `showError` to the cashier.

   </details>

4. Design level: when a member returns a book, the system finds the loan, records the return date, makes the book available and lowers the member's count of borrowed books. If the return is late, the member is suspended. Objects: `l : Loan`, `b : Book`, `m : Member`.
   <details><summary>Solution</summary>

   `System -> l : Loan: setReturnDate(today)`; `System -> b : Book: setAvailable(true)`; `System -> m : Member: decrementBorrowed()`; then `System -> l : Loan: isLate()` with its return, and `opt [late]` around `System -> m : Member: setStatus(suspended)`. Each operation belongs to the receiver's class.

   </details>

5. Chapter 4 exercise, supermarket till, cash payment only. The customer brings the items. The cashier enters each item's number (and the quantity if more than 1); the till shows its price and label. The cashier signals the end of the sale; the till shows the total; the cashier tells the customer the amount. The customer pays cash; the cashier enters the amount given and the till shows the change. The till records the sale and prints the ticket, which the cashier hands over. Draw the sequence diagram.
   <details><summary>Solution</summary>

   Lifelines, as in the slide's solution: the actor `Cashier`, the object `: Till`, the actor `Customer`. Messages in order: `bringItems` (customer to cashier); then `loop [for each item]` around `enterItem(number, quantity)` (cashier to till) and `price and label` from the till to the cashier and the customer (the screen faces both); `endOfSale` to the till; `total` to both; `amountToPay` (cashier to customer); `cash` (customer to cashier); `enterAmount(given)` to the till; `change` to both; `giveChange` to the customer; `ticket` from the till to the cashier; `giveTicket` to the customer. The slide shows the loop with a note "for each item"; a `loop` frame says the same. Cheque and card are left out, as the text asks.

   </details>
