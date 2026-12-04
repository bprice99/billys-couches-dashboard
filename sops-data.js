// Billy's Couches team SOPs + assessments. One file feeds the public SOP pages (/sop/:slug), the quizzes
// (/quiz/:slug), the HQ SOPs tab, and the server (which grades quizzes from the same answer keys).
// Block types: p (text), list (bullets), say / ask (script box), why, tip, warn, table ([[left, right], ...]).
(function (root) {
const SOPS = [
{ slug: 'refill', emoji: '🛋️', title: 'Swap Out & Refill the Store', who: 'Everyone', link: '/sop/refill', checklist: true,
  blurb: 'Clear sold couches, bring in pallets, fill the store, clean up. Checklist they submit to Billy.' },

{ slug: 'showing', emoji: '🤝', title: 'Store Showing', who: 'Anyone hosting showings', version: 'v15 · Dec 2026',
  blurb: 'Greeting to payment: how every showing should go.',
  intro: 'Every customer who walks in gets the same easy, no-pressure experience, and every sale gets rung up right.',
  sections: [
  { h: 'Before the customer arrives', blocks: [
    { list: ['Turn on music at a medium volume. Background level, nothing explicit.', 'Walk the whole store and wipe dust off any couch that needs it.', 'Check the floor for crumbs or mess and clean it up.', 'Have Billy Bucks on hand for any pickup going out today.'] },
    { why: 'First impressions count. A clean, welcoming store makes people comfortable, and comfortable people buy.' } ] },
  { h: 'Step 1: Greeting', blocks: [
    { p: 'Greet them by name within 30 seconds of walking in, then give the opener:' },
    { say: 'Everything with a price card on it is still available. If it doesn\'t have one, it\'s already sold. The cards also list any imperfections and the dimensions.' },
    { p: 'Then offer a drink. Every single time.' },
    { say: 'We have cold water and Diet Coke. Could I get you something to drink?' },
    { p: 'Then give them space to look around. Don\'t follow them around the store. Customers tell us they hate that.' } ] },
  { h: 'Step 2: Discovery questions', blocks: [
    { p: 'When they start looking at a couch or seem ready to talk, ask naturally:' },
    { list: ['Are you replacing an old couch or are you moving? (timeline and urgency)', 'How soon do you need one by? (pickup today or later)', 'What type of couch do you have now? (size and layout they\'re used to)'] } ] },
  { h: 'Step 3: Review the couch together', blocks: [
    { list: ['Walk them to the couch and point out every imperfection on the card.', 'Show the flaws yourself. Never let them find one later.'] },
    { ask: 'Are you okay with those imperfections?' },
    { ask: 'And as far as the size goes, would this fit your space?' },
    { p: 'Wait for a clear yes before talking payment. Don\'t rush this.' } ] },
  { h: 'Step 4: Add-ons, then payment', blocks: [
    { p: 'Before you total it up, always ask about add-ons and show the options in the order app (Scotchgard, and couch removal on deliveries).' },
    { say: 'Would you like to add any of these on?' },
    { p: 'About 60% of customers ask about Scotchgard. Explain it like this:' },
    { say: 'It doesn\'t completely prevent stains, but it makes them easier to remove when accidents do happen.' },
    { p: 'In the order app, check the "I asked about add-ons" box. Then:' },
    { say: 'There will be sales tax, just to let you know in advance, and a processing fee if you pay with card. Would you like me to total this up for you?' },
    { p: 'Open the Billy\'s Couches Order App and enter the couch, delivery (if they want it) and any add-ons.' },
    { table: [['Delivery', '$199 flat, within 50 miles of the Pacific store. Room of choice, stairs and setup included.'], ['Over 50 miles', 'Text Billy for a quote before you quote the customer.'], ['Ways to pay', 'Card, Klarna (pay in 4), Snap Finance (lease-to-own), Venmo, Zelle or cash.']] },
    { p: 'Hit Calculate & Preview. Turn the screen to the customer and read the total out loud: couch, delivery, sales tax, any card fee. When they approve, hit Send Receipt via SMS.' } ] },
  { h: 'Step 5: Prices and discounts', blocks: [
    { p: 'Prices are firm. The price on the card is the price. Never bring up a discount yourself.' },
    { say: 'Our prices are firm just because we already price them the best we possibly can afford.' },
    { p: 'Your discount authority, only if they\'re truly on the fence:' },
    { list: ['Offer $25 off first. Only go to $50 if $25 doesn\'t close them.', '$50 is the ceiling. Never off delivery or tax, couch price only.', 'Never lead with it.', 'Text Billy how much you took off and why.'] },
    { say: 'Usually I\'m not allowed to do this, but what I can do is take $25 off the couch price. Would that help at all?' },
    { say: 'Let me see what I can do. I can go to $50 off, and that is the most I\'m able to take off. Can we make that work?' } ] },
  { h: 'Step 6: Holds and holding fees', blocks: [
    { list: ['Paid in full = we hold it free for 5 days. We don\'t take deposits or hold unpaid couches.', 'Day 6 and after: $10 per day. The scheduling page charges it automatically when they book.', 'Write the Hold Until date on the price card.', 'Need longer than 5 days? Text Billy before agreeing to anything.'] },
    { p: 'Tell every buyer at the time of purchase, not on day 6:' },
    { say: 'We\'ll hold it here free for up to 5 days. After that it\'s $10 a day, so let\'s get your delivery or pickup booked before then.' } ] },
  { h: 'Step 7: Scheduling delivery or pickup', blocks: [
    { p: 'Path A: delivery or pickup on another day' },
    { list: ['Take payment and send the receipt. It includes their scheduling link.', 'Make sure they got the text before they leave.'] },
    { say: 'You\'re all set. Just whenever you get a moment today, book in the delivery or pickup.' },
    { p: 'Path B: taking it today' },
    { list: ['Take payment.', 'Help load the couch.', 'Have them sign the signature and agreement form.', 'Write their name on 2 Billy Bucks and hand them over.'] },
    { say: 'You\'re all set. Let\'s get it loaded up, and then I\'ll have you sign one quick form before you head out.' } ] },
  { h: 'If they ask about returns', blocks: [
    { table: [['Pickups', 'Final once it\'s loaded.'], ['Cancel before delivery', 'Refund minus a $99 cancellation fee.'], ['Switch couches before delivery', '$99 restocking fee.'], ['After delivery', 'Swap only, never a refund: $99 restocking + $199 redelivery. Swap credit is good for 14 days.']] },
    { p: 'Full policy: billyscouches.com/policy. Anything unusual, text Billy. Exceptions are his call only.' } ] },
  { h: 'Step 8: If nothing catches their eye', blocks: [
    { p: 'Get them on First Dibs before they leave. They see new couches before they go on the website.' },
    { ask: 'Would you like me to sign you up for First Dibs? When new couches come in, you\'d see them before they go on the website.' },
    { list: ['Pull up billyscouches.com/firstdibs and hand them the phone. Let them type it themselves.', 'Email is required. Phone is optional (we only text deals and discounts).', 'Make sure it says they\'re signed up before they leave.'] } ] },
  { h: 'Step 9: Billy Bucks', blocks: [
    { p: 'Referral program: the friend gets $50 off, the customer gets $50 cash from Billy. Treat each one like a $100 bill.' },
    { list: ['Write the customer\'s name on it before handing it over. Never hand one out blank.', 'Every pickup: 2 Billy Bucks as they leave.', 'Delivery sales: the driver hands them out at the delivery, not you.', 'Friends and family: write YOUR name on it and you earn the $50.'] },
    { say: 'Here are a couple of Billy Bucks with your name on them. If you send a friend our way, they get $50 off their couch and we\'ll send you $50 cash.' },
    { p: 'When someone brings one in: copy the name onto the "Referred by" line, take $50 off the couch, text Billy the name. Don\'t stack it with your $25/$50 discount without texting Billy.' } ] } ] },

{ slug: 'delivery', emoji: '🚚', title: 'Couch Moving & Delivery', who: 'Drivers and helpers', version: 'v5 · Dec 2026',
  blurb: 'How we move couches without damage, and how every delivery should go.',
  intro: 'A delivery is the last thing the customer sees from Billy\'s Couches. Move carefully, speak clearly, and don\'t leave until they\'re happy and the form is done.',
  sections: [
  { h: 'Driver rules (no exceptions)', blocks: [
    { list: ['No texting or phone while the truck is moving. Pull over to call.', 'Only approved stops: the customer\'s home, and gas if needed. No food stops or errands unless Billy says so.', 'Gas: fill up, pay, go. Not a 15-minute break.'] } ] },
  { h: 'Part 1: How we move couches', blocks: [
    { table: [['Pressing it', 'Picking up and moving the couch while it\'s standing tall.'], ['On its knees', 'How we flip a couch before a doorway. Never on its back.']] },
    { list: ['Before a doorway, flip the couch onto its knees, not on its back.', 'Hug the fabric side to the door frame so the feet never scrape the door.', 'After flipping, wait for your partner to re-adjust. Both say ready before you move.', 'Stairwells: carry it up standing tall. If it fits tall, it fits 9 times out of 10.', 'Never drag a couch across a floor. Lift it.', 'Lift with your legs. Ask for help instead of forcing it.'] },
    { p: 'Talk the whole time. Use these calls:' },
    { say: '"Ready?"  "1, 2, 3, lift."  "Hold on."  "Set it down."  "Flip it on its knees."  "Let\'s go up tall."  "Press it."  "Watch the wall on your side."' } ] },
  { h: 'Part 2: Loading and unloading the truck', blocks: [
    { list: ['Stand couches tall with the feet facing the wall.', 'Moving blanket on every couch. Fabric never touches the truck floor.', 'Strap every couch with a ratchet strap or bungee cord.', 'Cushions go in a separate spot, kept clean.'] },
    { warn: 'Fabric on the truck floor = dirt on a customer\'s couch. Blanket first, every time.' } ] },
  { h: 'Step 1: Call before you head out', blocks: [
    { say: 'Hey, this is ___ with Billy\'s Couches. How are you doing? Awesome. I\'m about to head your way with your couch. Just confirming the address is ___. My ETA is about ___ minutes. See you soon!' },
    { p: 'No answer? Leave a voicemail AND send a text. Customers should never be surprised when we show up.' },
    { say: 'Text: Hey, this is ___ with Billy\'s Couches. I\'m about to head your way with your couch. Just confirming the address is ___. My ETA is about ___ minutes. Thank you!' } ] },
  { h: 'Step 2: Arrive', blocks: [
    { list: ['Park where unloading is easy without blocking traffic, mailboxes or driveways.', 'Make sure it\'s the right house.', 'Knock or ring, step back, greet them, shake hands if it fits.'] },
    { say: 'Hey, I\'m ___ with Billy\'s Couches. Nice to meet you. Do you mind showing us where the couch is going? Perfect, we\'ll bring it right in.' } ] },
  { h: 'Step 3: Check the path first', blocks: [
    { list: ['Tight doorways, stairs, railings, low ceilings, sharp turns.', 'Rugs, cords, shoes, toys, anything breakable.', 'Wall corners, trim and floors that could scratch.'] },
    { say: 'Would you mind moving this real quick so we make sure nothing gets damaged?' },
    { why: 'Never force a couch through a tight space. A damaged wall costs us money and reputation.' } ] },
  { h: 'Step 4: Bring it in', blocks: [
    { list: ['Set the cushions aside. Bring the couch pieces in first, then the cushions.', 'Sectionals: place each piece, connect them, then cushions.', 'Sofa sets: biggest piece first, then the rest, then cushions.', 'Move slow, watch walls and trim, keep the couch off dirty ground.', 'Never look rushed or annoyed. The customer is watching.'] } ] },
  { h: 'Step 5: Set it up', blocks: [
    { list: ['Put it exactly where they want it.', 'Connect pieces, place cushions, fluff the pillows.', 'Take every blanket, strap and piece of trash with you.'] },
    { say: 'Mind if we connect the pieces and test the recliners with you, just so you know everything works?' } ] },
  { h: 'Step 6: Make sure they\'re happy', blocks: [
    { ask: 'How does it look? Are you happy with where it\'s set up?' },
    { p: 'Concern? Don\'t argue or get defensive.' },
    { say: 'No problem. I\'ll let Billy know, and we\'ll take care of it for you.' },
    { p: 'If it won\'t fit or they changed their mind: we don\'t refund at the door, it\'s a swap. Don\'t promise anything. Text Billy right away with photos.' } ] },
  { h: 'Step 7: Signature and agreement form', blocks: [
    { list: ['Customer types their name and checks the policy box.', 'You upload a photo of the couch set up in the home and submit.', 'Two people: driver does the form, helper does the Billy Bucks. Solo: form first, then Billy Bucks.'] },
    { say: 'Before we head out, Billy has us do this quick delivery form. Just type your name and check the policy box. This finalizes everything.' } ] },
  { h: 'Step 8: Billy Bucks', blocks: [
    { list: ['Write the customer\'s name on 2 Billy Bucks.', 'Hand them over in person, face up, like cash. Never leave them on the couch.'] },
    { say: 'One more thing before we go. Here are a couple of Billy Bucks with your name on them. If you send a friend our way, they get $50 off and Billy sends you $50 cash.' } ] },
  { h: 'Step 9 and 10: Goodbye, then text Billy', blocks: [
    { say: 'Thank you again. We really appreciate your business. Enjoy the couch!' },
    { say: 'To Billy: Delivery complete. Customer was happy, form submitted, Billy Bucks handed over.' } ] } ] },

{ slug: 'handbook', emoji: '📘', title: 'Company Handbook', who: 'Everyone', version: 'v2 · Dec 2026',
  blurb: 'Mission, principles, conduct, and the rules for cleaners and drivers.',
  intro: 'How we work at Billy\'s Couches. Read it once, and take the quiz.',
  sections: [
  { h: 'Mission', blocks: [
    { list: ['Clean, like-new and brand-new couches at an affordable price.', 'An easy, honest, transparent experience for families around St. Louis.', 'Move fast while still doing quality work.'] },
    { p: 'We expect you to work hard, communicate fast, respect customers and coworkers, take pride in your work, and represent the company professionally.' } ] },
  { h: 'Company principles', blocks: [
    { table: [['1. Everything done now, everything done quickly.', 'If it can be done now, do it now.'], ['2. Content is extremely valuable.', 'Photos and videos of couches, deliveries and cleanings. Send them to the group chat.'], ['3. See a problem? Point it out and get it solved.', 'Don\'t walk past it.'], ['4. There\'s always something that can be done.', 'Finished a task? Find the next one.'], ['5. Fast decision-making.', 'A fast decision beats a slow, perfect one.']] } ] },
  { h: 'Conduct', blocks: [
    { list: ['Show up on time.', 'Communicate respectfully.', 'Stay productive and follow instructions.', 'Work safely and honestly.', 'Respect company equipment, trucks, tools and customer homes.'] } ] },
  { h: 'Phones', blocks: [
    { p: 'Only for work messages, navigation, job photos/videos/forms, and emergencies. Scrolling, texting and social media on shift aren\'t allowed. Repeated issues: warnings, fewer hours, then termination.' } ] },
  { h: 'Scheduling and availability', blocks: [
    { list: ['Fill out the weekly availability form every week.', 'Check the daily job board the night before and confirm your jobs.', 'Tell Billy as early as possible if something comes up.', 'Log your hours on the work log at the end of every shift.'] },
    { p: 'Repeated lateness, call-offs or poor communication can mean fewer future shifts.' } ] },
  { h: 'Safety and confidentiality', blocks: [
    { list: ['Lift carefully and use the right equipment.', 'Protect customer homes and company property.', 'Report any accident or damage immediately.', 'Pricing, sourcing, customer info and how we operate stay inside the company.'] } ] },
  { h: 'Leaving and discipline', blocks: [
    { p: 'Resigning: 2 weeks notice minimum.' },
    { table: [['1st issue', 'Verbal warning'], ['2nd issue', 'Second warning, possible pay or hour reduction'], ['3rd issue', 'Termination']] },
    { warn: 'Immediate termination, no warnings: theft, dishonesty, serious disrespect, unsafe behavior, intentional damage, no-call/no-show, intoxication while working.' } ] },
  { h: 'Cleaners', blocks: [
    { list: ['Deep cleaning, warehouse cleanup, showroom touch-ups, staging, couch photos, helping with showings.', 'Hourly does not mean slow. Move with urgency and stay on task.', '4-hour cap per couch cleaning unless it\'s heavily soiled or Billy approves more.', 'Log every cleaning on the work log (spot and deep cleans separately).', 'Dirty, streaky, smelly or rushed = re-clean on your own time.', 'Stains or pet hair that won\'t come out: tell Billy BEFORE you call it done.'] },
    { table: [['Volume bonus', '+$20 for 4+ deep cleans in a week (spot cleans don\'t count)'], ['Showing bonus', '+$20 when a showing you helped with buys']] } ] },
  { h: 'Drivers', blocks: [
    { list: ['Safe pickups and deliveries, proper loading, protecting customer homes.', 'Moving blankets and straps used properly, every time.', 'Keep the truck clean and the dollies, straps and blankets organized.', 'Report maintenance issues and damage immediately.', 'Valid license, follow traffic laws, never drive under the influence.'] },
    { warn: 'Unsafe driving can mean immediate termination. Repeated preventable damage means fewer jobs, less pay, or termination.' },
    { table: [['Showing bonus', '+$20 when a showing you helped with buys']] } ] } ] },

{ slug: 'billybucks', emoji: '💵', title: 'Billy Bucks', who: 'Everyone', version: 'Dec 2026',
  blurb: 'Our referral bills: when to hand them out and what to say.',
  intro: 'A Billy Buck is a $100 bill. $50 off for the friend who brings it in, $50 cash from Billy to the name on it. Treat it like real cash and customers will too.',
  sections: [
  { h: 'When to hand them out', blocks: [
    { table: [['Deliveries (driver)', 'Couch set up, customer has sat on it, right before you leave. Name: the customer.'], ['Pickups (whoever loads it)', 'Paid and loaded, right before they drive off. Name: the customer.'], ['Friends and family (anyone)', 'Someone you know needs a couch. Name: YOU, so you earn the $50.']] },
    { say: 'These are Billy Bucks. Give one to a friend: they get $50 off, and Billy pays you $50 cash.' } ] },
  { h: 'Do and don\'t', blocks: [
    { list: ['DO keep them flat in an envelope, write the name first, hand over 2 face up like cash, say "$50 off" and "$50 cash" out loud.', 'DON\'T call it a coupon, toss it on the couch, hand one out before payment or during a complaint, or laugh it off.'] } ] },
  { h: 'When someone brings one in', blocks: [
    { list: ['A photo of it works too.', 'Copy the name onto "Referred by".', '$50 off the couch price.', 'Text Billy both names so he can pay the $50.'] } ] },
  { h: 'When they ask', blocks: [
    { table: [['"Is this real?"', '100%. Billy pays every referral in cash, personally.'], ['"How do I get my $50?"', 'When your friend buys, Billy reaches out and pays you.'], ['"What if they lose it?"', 'A photo works, or they can just tell us your name.'], ['"Can I use it myself?"', 'It\'s for friends you send our way. That\'s how you earn the cash.']] } ] } ] }
];

// Assessments. type: one (single answer), multi (pick all that apply). a = index or array of indexes.
const QUIZZES = [
{ slug: 'handbook', title: 'Company Handbook', sop: 'handbook', who: 'Everyone', qs: [
  { q: 'What is Company Principle #1?', o: ['Everything done now, everything done quickly', 'Quality over speed, no matter how long it takes', 'The customer is always right', 'Work at your own pace'], a: 0 },
  { q: 'Which of these are expected from every team member? (Pick all that apply)', type: 'multi', o: ['Show up on time', 'Communicate respectfully', 'Work safely and honestly', 'Respect company equipment and customer homes', 'Take tools home for personal use'], a: [0, 1, 2, 3] },
  { q: 'Which phone uses are OK during a shift? (Pick all that apply)', type: 'multi', o: ['Work messages', 'Navigation', 'Job photos, videos and forms', 'Emergencies', 'Scrolling social media'], a: [0, 1, 2, 3] },
  { q: 'Something comes up and you can\'t make a shift. What do you do?', o: ['Tell Billy as early as possible', 'Mention it when the shift starts', 'Ask a coworker to cover and don\'t tell Billy', 'Just don\'t show up'], a: 0 },
  { q: 'How do you give Billy your availability?', o: ['The weekly availability form', 'Tell him in person sometime', 'He\'ll guess', 'Post it on Instagram'], a: 0 },
  { q: 'Which of these get you fired immediately, with no warnings? (Pick all that apply)', type: 'multi', o: ['Theft', 'No-call/no-show', 'Intoxication while working', 'Unsafe behavior', 'Being 2 minutes late once'], a: [0, 1, 2, 3] },
  { q: 'How much notice do you need to give if you quit?', o: ['None', '1 week', '2 weeks minimum', '1 month'], a: 2 },
  { q: 'You finish your task early. What now?', o: ['Find the next thing that needs doing', 'Wait on your phone until someone tells you', 'Leave early', 'Take a long break'], a: 0 },
  { q: 'You damage something on a job. What do you do?', o: ['Report it to Billy immediately', 'Hide it', 'Wait to see if anyone notices', 'Blame the customer'], a: 0 },
  { q: 'How does the cleaning volume bonus work?', o: ['+$20 for 4+ deep cleans in a week', '+$20 for any 4 cleanings, spot cleans included', '+$50 per cleaning', 'There is no bonus'], a: 0 } ] },

{ slug: 'delivery', title: 'Couch Moving & Delivery', sop: 'delivery', who: 'Drivers and helpers', qs: [
  { q: 'How do you keep the couch feet from scratching a door frame?', o: ['Hug the fabric side of the couch to the door frame', 'Drag the feet across the frame', 'Tilt the couch sideways and push', 'Take the door off'], a: 0 },
  { q: 'Before a doorway, how do you flip the couch for the best angle?', o: ['Onto its knees', 'Onto its back', 'Onto the cushions', 'Keep it flat and force it through'], a: 0 },
  { q: 'What does "pressing it" mean?', o: ['Picking up and moving the couch while it\'s standing tall', 'Pushing the cushions down', 'Sliding it across the floor', 'Pressing the recliner button'], a: 0 },
  { q: 'You just flipped the couch before a doorway. What do you do next?', o: ['Wait for your partner to re-adjust and both confirm you\'re ready', 'Move right away', 'Push it through without talking', 'Set it down and take a break'], a: 0 },
  { q: 'Which are correct when loading a couch in the truck? (Pick all that apply)', type: 'multi', o: ['Feet face the wall when standing tall', 'Strap it with a ratchet strap or bungee cord', 'Use a moving blanket', 'Let the fabric touch the truck floor'], a: [0, 1, 2] },
  { q: 'What order do you bring things in at a delivery?', o: ['Couch pieces first, then the cushions', 'Cushions first', 'Everything at once', 'Whatever is closest'], a: 0 },
  { q: 'What do you do BEFORE heading to the customer?', o: ['Call to confirm the address and give your ETA (voicemail + text if no answer)', 'Nothing, just show up', 'Text Billy only', 'Wait for them to call you'], a: 0 },
  { q: 'Which of these are allowed stops on a delivery? (Pick all that apply)', type: 'multi', o: ['The customer\'s home', 'Gas, if needed', 'Fast food', 'Running a personal errand'], a: [0, 1] },
  { q: 'The couch won\'t fit and the customer asks for a refund at the door. What do you do?', o: ['Don\'t promise anything. Explain it\'s a swap, and text Billy with photos', 'Give them their money back', 'Force the couch through', 'Leave it on the porch'], a: 0 },
  { q: 'What has to happen before you leave every delivery? (Pick all that apply)', type: 'multi', o: ['Signature and agreement form submitted with a photo', '2 Billy Bucks with the customer\'s name handed over', 'Blankets, straps and trash taken out', 'Ask for a tip'], a: [0, 1, 2] } ] },

{ slug: 'showing', title: 'Store Showing', sop: 'showing', who: 'Anyone hosting showings', qs: [
  { q: 'What do you offer every customer during the greeting?', o: ['A drink: cold water or Diet Coke', 'A discount', 'A Billy Buck', 'Nothing'], a: 0 },
  { q: 'While they\'re browsing, you should:', o: ['Give them space, don\'t follow them around', 'Stay right behind them', 'Tell them about every couch', 'Ask them to hurry'], a: 0 },
  { q: 'When should you point out a couch\'s imperfections?', o: ['Before they buy, walk them through every one on the card', 'Only if they ask', 'After they pay', 'Never'], a: 0 },
  { q: 'Before totaling up the order, what do you always ask?', o: ['"Would you like to add any of these on?"', '"Do you want a discount?"', '"Cash or card?"', 'Nothing, just total it'], a: 0 },
  { q: 'How much is delivery?', o: ['$199 flat within 50 miles of the Pacific store', '$150 within 40 miles', 'Free', '$99'], a: 0 },
  { q: 'A customer asks for a lower price. What\'s your first answer?', o: ['"Our prices are firm just because we already price them the best we possibly can afford."', 'Offer $50 off right away', 'Offer free delivery', 'Say you\'ll ask Billy'], a: 0 },
  { q: 'What\'s the most discount you can ever give (and on what)?', o: ['$50, couch price only, after offering $25 first', '$100 off anything', '$50 off delivery', 'Whatever closes the sale'], a: 0 },
  { q: 'How long do we hold a paid couch for free, and what after that?', o: ['5 days free, then $10 per day', '5 days free, then $20 per day', '30 days free', 'We don\'t hold couches'], a: 0 },
  { q: 'A customer takes their couch home today. What happens after it\'s loaded? (Pick all that apply)', type: 'multi', o: ['They sign the signature and agreement form', 'You hand them 2 Billy Bucks with their name on them', 'You give them a refund option for 30 days'], a: [0, 1] },
  { q: 'Nothing catches their eye. What do you do before they leave?', o: ['Sign them up for First Dibs on billyscouches.com/firstdibs (they type it)', 'Nothing', 'Offer a discount', 'Ask them to leave a review'], a: 0 } ] }
];
const D = { SOPS, QUIZZES, PASS: 0.8 };
if (typeof module !== 'undefined' && module.exports) module.exports = D; else root.SOPDATA = D;
})(this);
