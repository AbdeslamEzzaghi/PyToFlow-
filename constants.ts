export const DEMOS = [
  {
    name: 'Demo 1: Basic Logic',
    code: `st=>start: Start
e=>end: End
op1=>operation: enter a number
op2=>operation: positive
op3=>operation: negative
cond=>condition: number >= 0

st->op1->cond
cond(yes)->op2->e
cond(no)->op3->e`
  },
  {
    name: 'Demo 2: Flowstate',
    code: `st=>start: Start|past
e=>end: End|approved
op1=>operation: My Operation|current
sub1=>subroutine: My Subroutine|invalid
cond1=>condition: Yes or No?|approved
cond2=>condition: Good idea|request
io=>inputoutput: catch something...|future

st->op1->cond1
cond1(yes, right)->cond2
cond1(no)->sub1(left)->op1
cond2(yes)->io->e
cond2(no)->op1`
  },
  {
    name: 'Demo 3: Process Flow',
    code: `st=>start: Improve your l10n process!
e=>end: Continue to have fun!
op1=>operation: Go to locize.com
op2=>operation: Read the awesomeness
op3=>operation: Register
op4=>operation: Login
op5=>operation: Create a demo project
op6=>operation: Start your real project
op7=>operation: Subscribe
op8=>operation: send email
op9=>operation: Read about improving your localization workflow or another source
cond1=>condition: Interested to getting started?
cond2=>condition: valid password?
cond3=>condition: reset password?

st->op1->op2->cond1
cond1(yes)->op3->op4->cond2
cond1(no)->op9->e
cond2(yes)->op5->op6->op7->e
cond2(no)->cond3
cond3(yes)->op8->op4
cond3(no)->op4`
  },
  {
    name: 'Demo 4: Custom Branches',
    code: `st=>start: Need something to be translated!
e=>end: Be happy!
op1=>operation: Check out how it works!
op2=>operation: Why should you become a localistar?
op3=>operation: Work together with your partner!
op4=>operation: Why should you choose a localistar?
cond=>condition: Are you a client or a translator?

st->cond
cond(client, right)->op1
cond(translator, left)->op2
op1(right)->op3(right)->e
op2->op4->op3`
  }
];
