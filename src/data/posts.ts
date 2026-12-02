import type { FAQ } from '../config';

export interface Post {
  slug: string;
  title: string;
  description: string;      // meta description
  headline: string;         // display headline
  author: string;           // shop name or technician
  publishedISO: string;     // e.g. "2026-07-15"
  updatedISO?: string;
  readMinutes: number;
  category: string;
  excerpt: string;
  body: string;             // full HTML/markup body — kept simple
  faqs?: FAQ[];
}

/*
  SEO content strategy:
  - Target hyperlocal, high-intent queries where a Clayton County auto shop can
    reasonably rank and convert. Prefer searches tied to an actual pain point
    over broad informational queries.
  - Internal-link generously to the service and location pages — this spreads
    link equity to the pages that monetize.
  - Each post carries FAQPage schema via the [slug].astro template and the
    base Article schema from the layout.
*/
export const POSTS: Post[] = [
  {
    slug: 'clayton-county-emissions-pass-guide',
    title: 'Clayton County Emissions Testing: How to Pass (and What to Do If You Fail) | Southlake Auto Care',
    description: 'Failing Clayton County emissions? Here’s a full guide to Georgia emissions testing — who needs it, what the test checks, why cars fail, and how to pass on the re-test.',
    headline: 'Clayton County Emissions Testing: How to Pass (and What to Do If You Fail)',
    author: 'Southlake Auto Care',
    publishedISO: '2026-12-02',
    readMinutes: 9,
    category: 'Emissions & Diagnostics',
    excerpt: "Clayton County is one of 13 metro Atlanta counties that require emissions testing. If your car won't pass — or the check engine light is on — here's what's actually happening, and how to fix it fast.",
    body: `
<p class="mt-6 text-lg leading-relaxed">If your tag renewal notice landed in the mail and your check engine light is on, you already know the feeling. Clayton County requires an emissions test on most gasoline vehicles before you can renew your Georgia registration, and failing the test means no renewal — and a $25 re-test fee on top of whatever the repair costs. This guide walks through exactly how emissions testing works in Clayton County, why cars fail, and what Southlake Auto Care does to get you back on the road.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">Who Needs Emissions Testing in Clayton County?</h2>
<p class="mt-4 text-lg leading-relaxed">Georgia requires emissions testing in 13 metro Atlanta counties — Cherokee, <strong>Clayton</strong>, Cobb, Coweta, DeKalb, Douglas, Fayette, Forsyth, Fulton, Gwinnett, <strong>Henry</strong>, Paulding, and Rockdale. If your vehicle is registered in one of these counties, you likely need a test before every annual renewal.</p>
<p class="mt-4 text-lg leading-relaxed">The requirement applies to most <strong>gasoline-powered passenger vehicles and light trucks that are 3 to 25 model years old</strong>. There are real exemptions worth knowing:</p>
<ul class="mt-4 space-y-2 text-lg">
  <li>&bull; Vehicles in their first three model years (brand-new cars)</li>
  <li>&bull; Vehicles 26 model years or older (true classics)</li>
  <li>&bull; All-electric vehicles</li>
  <li>&bull; Motorcycles</li>
  <li>&bull; Diesel-powered vehicles</li>
  <li>&bull; Trucks with a gross vehicle weight rating above 8,500 lbs</li>
</ul>
<p class="mt-4 text-lg leading-relaxed">If your vehicle doesn't fit one of those categories and it's registered in Clayton or Henry County, you need the test. No exceptions for "I only drive on weekends" or "the light just came on."</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">What the Emissions Test Actually Checks</h2>
<p class="mt-4 text-lg leading-relaxed">Modern Georgia emissions testing is mostly done through your car's own on-board diagnostics port. The inspector plugs a scan tool into the OBD-II connector under the dash and reads two things:</p>
<ol class="mt-4 space-y-3 text-lg list-decimal list-inside">
  <li><strong>Is the check engine light on?</strong> A solid or flashing MIL is an automatic fail — no further test needed.</li>
  <li><strong>Are the readiness monitors complete?</strong> Your car has 8&ndash;11 internal self-tests it runs during normal driving. If too many are "not ready," the test can't be completed, and you fail by default.</li>
</ol>
<p class="mt-4 text-lg leading-relaxed">For older vehicles that pre-date OBD-II, inspectors use a tailpipe dynamometer test that measures actual exhaust emissions during simulated driving. Most Clayton County drivers are on the OBD-II side.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">Why Vehicles Fail — The Real Reasons</h2>
<p class="mt-4 text-lg leading-relaxed">Of every failed emissions test we see at the shop, the cause is almost always one of these six:</p>
<ul class="mt-4 space-y-3 text-lg">
  <li><strong>Check engine light on.</strong> By far the most common. The cause could be anything from a loose gas cap to a failing catalytic converter — but the light itself means an automatic fail.</li>
  <li><strong>Readiness monitors not set.</strong> This happens when the battery was recently disconnected, codes were cleared with a scan tool, or the vehicle hasn't been driven far enough. Monitors reset to "not ready" and need a specific drive cycle to re-run.</li>
  <li><strong>Oxygen sensor failure.</strong> O2 sensors degrade over time, especially in Georgia's humid climate. A failing upstream or downstream O2 sensor is one of the most common check engine triggers tied to emissions.</li>
  <li><strong>Catalytic converter efficiency (P0420 / P0430).</strong> The code says catalytic converter, but the real cause is often upstream — misfires, oil burning, or a bad O2 sensor that damaged the cat over time.</li>
  <li><strong>EVAP system leaks.</strong> A cracked purge valve, a bad gas cap, or a torn vent hose triggers evaporative emissions codes. These are among the cheapest to fix if diagnosed correctly.</li>
  <li><strong>Misfires.</strong> Worn spark plugs, failing ignition coils, or a vacuum leak all cause misfires that trigger the check engine light and will fail the test.</li>
</ul>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">The Mistake That Costs Clayton County Drivers an Extra $25</h2>
<p class="mt-4 text-lg leading-relaxed">Here's a mistake we see constantly: a driver gets a check engine light, has the code cleared at an auto parts store (or does it themselves), and goes straight to the emissions station. They fail — not because the original problem is back, but because <strong>clearing the code resets all the readiness monitors to "not ready."</strong></p>
<p class="mt-4 text-lg leading-relaxed">Those monitors need a specific drive cycle to re-run — typically several hundred miles of mixed city and highway driving. If you walk into the emissions station right after clearing a code, you'll fail with "monitors not ready," pay the $25 test fee, and have to come back.</p>
<p class="mt-4 text-lg leading-relaxed">At Southlake Auto Care, we do it the right way: diagnose the actual cause, repair it, let the monitors run (or drive it enough to complete the cycle ourselves), and verify readiness is set before you go test. That's the difference between one trip to the emissions station and two.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">Our Emissions Repair Process</h2>
<ol class="mt-4 space-y-4 text-lg list-decimal list-inside">
  <li><strong>Full OBD-II scan.</strong> We pull every stored, pending, and permanent code from every module — not just the engine.</li>
  <li><strong>Freeze frame + live data review.</strong> We look at what was happening when the code set — fuel trims, O2 voltages, misfire counters, timing.</li>
  <li><strong>Physical inspection.</strong> Vacuum leaks, wiring damage, bad connectors, cracked hoses, and gas cap condition — things data alone won't reveal.</li>
  <li><strong>Written diagnosis and estimate.</strong> You get a clear explanation of the problem and the cost before any work starts.</li>
  <li><strong>Repair.</strong> Quality parts, installed correctly.</li>
  <li><strong>Drive cycle completion.</strong> We make sure the readiness monitors have run and the repair is holding before you leave.</li>
</ol>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">How to Avoid Failing in the First Place</h2>
<p class="mt-4 text-lg leading-relaxed">A few habits dramatically reduce your odds of a surprise emissions fail:</p>
<ul class="mt-4 space-y-2 text-lg">
  <li>&bull; Don't ignore the check engine light. The longer it's on, the more it costs to fix.</li>
  <li>&bull; Keep up with <a href="/oil-change-jonesboro-ga" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">regular oil changes</a> — clean oil protects the sensors and catalytic converter.</li>
  <li>&bull; Make sure your gas cap clicks three times when you tighten it.</li>
  <li>&bull; If a shop or parts store clears a code, drive at least 100&ndash;200 miles before you test.</li>
  <li>&bull; Replace spark plugs on the manufacturer's schedule to prevent misfires.</li>
</ul>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">Already Failed? Here's What to Do</h2>
<p class="mt-4 text-lg leading-relaxed">Save the failure receipt from the emissions station — it lists the specific codes that triggered the fail, which gives us a head start on the diagnosis. Bring the car to us, and we'll run full <a href="/check-engine-light-jonesboro-ga" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">check engine light diagnostics</a>, give you a written estimate, complete the repair, and verify everything is ready before you head back to the station.</p>
<p class="mt-4 text-lg leading-relaxed">Not sure where your check engine light fits? Try our <a href="/car-diagnostic" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">interactive car diagnostic tool</a>, or call us at (770) 961-8500 and describe what's happening. We serve drivers across <a href="/clayton-county-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Clayton County</a> and <a href="/henry-county-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Henry County</a> — from <a href="/jonesboro-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Jonesboro</a> and <a href="/morrow-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Morrow</a> to <a href="/riverdale-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Riverdale</a> and <a href="/stockbridge-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Stockbridge</a>.</p>
<p class="mt-4 text-lg leading-relaxed">Ready to get on the schedule? <a href="/schedule-service" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Book your diagnostic online</a> or give us a call. Most emissions-related repairs are same-day or next-day, and we'll hand back a vehicle that passes on the first re-test.</p>
`,
    faqs: [
      {
        q: 'How much does the emissions test itself cost in Clayton County?',
        a: 'The test fee is capped by the Georgia Department of Natural Resources and runs about $25 at most testing stations. If you fail, you can re-test once at the same station within 30 days (some stations offer free re-tests with proof of repair — ask before you leave).'
      },
      {
        q: 'Can I drive without passing emissions?',
        a: "You can drive on a current registration, but you can't renew your tag without passing. And if your tag expires, you risk getting pulled over and ticketed. If the check engine light is also flashing (not just solid), you shouldn't be driving it at all — a flashing light usually means active misfire, which can wreck the catalytic converter in a matter of miles."
      },
      {
        q: 'My check engine light was on, now it’s off. Can I pass?',
        a: "Not necessarily. A light that turned itself off usually means the condition that triggered it is intermittent — and the code is often still stored as 'pending' in the computer's memory, which the emissions scanner can read. Also, readiness monitors may have reset. Bring it in so we can confirm before you waste a $25 test fee."
      },
      {
        q: 'What if my vehicle is close to 25 model years old?',
        a: "Once your vehicle hits its 26th model year, it's permanently exempt from Georgia emissions testing. A 2000 model vehicle, for example, was exempt starting in 2026. Check your model year against the current year — if it's in that window, call your county tag office to confirm your exemption status."
      },
      {
        q: 'How long will it take you to fix my emissions issue?',
        a: "Most common emissions repairs (O2 sensors, EVAP valves, spark plugs, coils) are same-day. More involved repairs like catalytic converters or wiring can take a day or two. We'll give you a realistic time estimate up front, along with the price, before any work starts."
      },
      {
        q: 'Do you guarantee I’ll pass after the repair?',
        a: "We stand behind our emissions diagnosis and repair work with a written warranty. If we diagnose and fix an emissions-related failure and the vehicle doesn't pass the re-test for the same reason, we make it right. Ask us for the specific warranty terms when we quote your job."
      }
    ]
  },

  {
    slug: 'winter-car-maintenance-atlanta-georgia',
    title: 'Winter Car Maintenance in Georgia: 2026 Checklist for Atlanta-Area Drivers | Southlake Auto Care',
    description: 'Georgia winters are mild but tough on cars in specific ways. Here’s a winter maintenance checklist written for Atlanta-area drivers — what to check, what to skip, and when to call a shop.',
    headline: 'Winter Car Maintenance in Georgia: A 2026 Checklist for Atlanta-Area Drivers',
    author: 'Southlake Auto Care',
    publishedISO: '2026-12-02',
    readMinutes: 8,
    category: 'Seasonal Maintenance',
    excerpt: "Atlanta winters aren't harsh by national standards, but they're tough on cars in specific ways — batteries, tire pressure, heating systems, and more. Here's what Clayton County drivers should actually check before the cold snaps.",
    body: `
<p class="mt-6 text-lg leading-relaxed">If you're from somewhere colder, Georgia winter probably doesn't register. But every December we see the same pattern: dead batteries, sluggish starts, no-heat complaints, warped rotors from one hard ice-morning stop, and a steady stream of check engine lights triggered by cold-weather sensor drift. Mild as Atlanta winter is, it hits cars in specific, predictable ways. Here's what Clayton County and Henry County drivers should actually check before the first real cold snap.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">1. Battery &mdash; The #1 Winter Breakdown Cause</h2>
<p class="mt-4 text-lg leading-relaxed">Car batteries lose about 35&#37; of their cranking power at 32&deg;F compared to 80&deg;F. Combine that with a battery that was already weakening under Atlanta summer heat (heat is actually harder on battery chemistry than cold) and you get the classic December morning: the engine cranks slow, then doesn't crank at all.</p>
<p class="mt-4 text-lg leading-relaxed">If your battery is three years old or more, get it tested now, not after it leaves you stranded at Hartsfield-Jackson or in the Southlake Mall parking lot. A proper load test takes a few minutes and tells you exactly how much life it has left. Tell-tale signs you shouldn't ignore:</p>
<ul class="mt-4 space-y-2 text-lg">
  <li>&bull; Slower than usual cranking on cold mornings</li>
  <li>&bull; Dim or flickering headlights at idle</li>
  <li>&bull; Dashboard warning light for charging system</li>
  <li>&bull; Needed a jump at any point in the last 12 months</li>
</ul>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">2. Tire Pressure &mdash; It Drops with Temperature</h2>
<p class="mt-4 text-lg leading-relaxed">Tire pressure drops roughly 1 PSI for every 10&deg;F temperature decrease. When Atlanta swings from an 80&deg;F fall afternoon to a 30&deg;F December morning, you can lose 5 PSI overnight without noticing. Under-inflated tires wear out faster, handle worse on wet roads, and are the #1 reason your TPMS warning light comes on in December.</p>
<p class="mt-4 text-lg leading-relaxed">Check your pressure at the start of winter when the tires are cold (first thing in the morning, before driving). The correct PSI is on a sticker in the driver's door jamb &mdash; not the number stamped on the tire sidewall. While you're at it, check the tread depth: a worn tire that handled fine in dry weather can turn dangerous on wet or icy pavement.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">3. Heater and Defroster &mdash; Test Before You Need Them</h2>
<p class="mt-4 text-lg leading-relaxed">The first cold morning is not the moment to discover your heater core is clogged or your blend door actuator has failed. Cabin heat problems are weirdly common in late fall because the system hasn't been used all summer. Signs something isn't right:</p>
<ul class="mt-4 space-y-2 text-lg">
  <li>&bull; Weak airflow from the vents</li>
  <li>&bull; Lukewarm air when it should be hot</li>
  <li>&bull; Sweet smell in the cabin (coolant leak from heater core &mdash; get this checked immediately)</li>
  <li>&bull; Defroster doesn't clear the windshield quickly</li>
  <li>&bull; Water on the passenger floor (clogged AC drain or heater core leak)</li>
</ul>
<p class="mt-4 text-lg leading-relaxed">The same system that runs your <a href="/auto-ac-repair-jonesboro-ga" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">AC in summer</a> runs your heat in winter &mdash; and problems show up in both directions.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">4. Engine Oil &mdash; Cold-Weather Viscosity Matters</h2>
<p class="mt-4 text-lg leading-relaxed">Cold oil is thicker oil. Modern engines use low-viscosity oils (0W-20 is common) specifically to flow fast on cold starts, when most engine wear actually happens. If you're overdue for an oil change heading into winter &mdash; or if a previous shop filled you with the wrong viscosity &mdash; cold starts are the most expensive moment for your engine.</p>
<p class="mt-4 text-lg leading-relaxed">If it's been more than 5,000&ndash;7,500 miles (or a year) since your last <a href="/oil-change-jonesboro-ga" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">oil change</a>, get it done before the real cold hits. Make sure the shop uses the viscosity your manufacturer specifies &mdash; it's usually printed right on the oil fill cap.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">5. Brakes &mdash; Especially After the First Cold Rain</h2>
<p class="mt-4 text-lg leading-relaxed">Georgia winters bring cold rain and the occasional ice morning. Both demand more from your brakes than dry summer driving. Thin pads that handled fine in July are a different story on a slick I-75 exit in December. If you've been meaning to get the brakes checked &mdash; squealing, vibration, longer stopping distances &mdash; now is the moment.</p>
<p class="mt-4 text-lg leading-relaxed">We offer a free brake inspection at the shop. Pads, rotors, calipers, and fluid condition all checked, with a written estimate before any work is done. See the <a href="/brake-repair-jonesboro-ga" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">brake repair</a> page for details.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">6. Wiper Blades &mdash; Six Months of Sun Has Done Damage</h2>
<p class="mt-4 text-lg leading-relaxed">Atlanta summer sun bakes rubber wiper blades hard. By December they're usually streaking, chattering, or missing sections of the windshield. Winter rain and the occasional freeze-thaw demand blades that actually clear the glass. Replacement is cheap and takes minutes &mdash; and the wait is at 2 AM on I-285 in a rainstorm.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">7. Coolant &mdash; Not Just for Summer</h2>
<p class="mt-4 text-lg leading-relaxed">Coolant (antifreeze) is a 50/50 mix of coolant and water for a reason: it won't freeze in a Georgia winter, but a diluted mix (or old, broken-down coolant) can and will. Degraded coolant also stops protecting metal engine parts from corrosion. If you haven't had a coolant flush in the last 5 years, it's worth testing.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">8. Check Engine Light &mdash; Don't Blame the Cold</h2>
<p class="mt-4 text-lg leading-relaxed">Cold weather doesn't cause check engine lights &mdash; but it can expose problems that were marginal in warmer weather. A weakening oxygen sensor, a slow EVAP leak, or an intermittent misfire often shows up for the first time on a cold morning. If the light comes on, don't just hope it clears. Get it <a href="/check-engine-light-jonesboro-ga" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">diagnosed early</a> &mdash; especially if your emissions test is coming up.</p>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">Winter Emergency Kit (Keep in Your Car)</h2>
<p class="mt-4 text-lg leading-relaxed">Atlanta ice storms are rare but real. One good one and the whole metro shuts down. A basic winter kit covers 95&#37; of what you'd need:</p>
<ul class="mt-4 space-y-2 text-lg">
  <li>&bull; Jumper cables or a portable jump pack</li>
  <li>&bull; Phone charger (both USB-C and USB-A)</li>
  <li>&bull; Blanket and warm layer</li>
  <li>&bull; Flashlight with fresh batteries</li>
  <li>&bull; Small ice scraper (yes, even in Georgia)</li>
  <li>&bull; Bottled water and a few snacks</li>
  <li>&bull; Written list of emergency contacts and a tow service number</li>
</ul>

<h2 class="mt-10 text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal-900">Get a Full Winter Check in One Visit</h2>
<p class="mt-4 text-lg leading-relaxed">Running through this list yourself is fine, but if you'd rather have a technician do it, we offer a comprehensive winter maintenance check. Oil, battery, brakes, tires, fluids, hoses, belts, heating system, lights, wipers &mdash; all covered. You'll walk out with a written report of what's good, what needs attention soon, and what should wait.</p>
<p class="mt-4 text-lg leading-relaxed">We serve drivers across <a href="/clayton-county-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Clayton County</a> and <a href="/henry-county-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Henry County</a>, including <a href="/jonesboro-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Jonesboro</a>, <a href="/morrow-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Morrow</a>, <a href="/forest-park-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Forest Park</a>, <a href="/stockbridge-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Stockbridge</a>, and <a href="/mcdonough-auto-repair" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">McDonough</a>. <a href="/schedule-service" class="font-bold text-accent-700 hover:text-accent-600 underline underline-offset-2">Book your winter check online</a> or call (770) 961-8500. Most winter inspections are in-and-out the same day.</p>
`,
    faqs: [
      {
        q: 'Do I really need to winterize my car in Georgia?',
        a: "Not winterize the way you would in Minnesota — no snow tires, no block heater. But the specific issues Georgia winter creates (dead batteries after a hot summer, tire pressure drops, heater problems after six months of AC-only use) are real and predictable. A basic winter check catches those before they strand you."
      },
      {
        q: 'How can I tell if my battery is about to die?',
        a: "Common signs: slower-than-usual cranking on cold mornings, dim or flickering headlights (especially at idle), electrical glitches like clock resets or radio presets lost, and a battery/charging dashboard warning light. If any of those sound familiar — or the battery is more than 3 years old — get it load-tested. The test is quick and tells you exactly how much capacity is left."
      },
      {
        q: 'What viscosity oil should I use in winter?',
        a: "Whatever your manufacturer specifies — it's printed on the oil fill cap and in your owner's manual. Most modern vehicles use a multi-viscosity synthetic like 0W-20 or 5W-30. The 'W' (winter) number is what matters for cold starts; lower means thinner at low temperatures, which flows faster to protect the engine during startup. Don't deviate from the spec unless a shop has a specific reason."
      },
      {
        q: 'My heater is blowing cold air — what’s wrong?',
        a: "Several possibilities: low coolant (most common), a stuck thermostat, a clogged heater core, or a failed blend-door actuator. In many cases the fix is simple and cheap. But a sweet smell or fog in the cabin can mean a leaking heater core, which should be checked right away. Bring it in and we'll diagnose it."
      },
      {
        q: 'Should I check tire pressure monthly in winter?',
        a: "Yes. Tire pressure drops about 1 PSI per 10°F temperature drop, so an Atlanta cold snap can knock you well below spec overnight. Check first thing in the morning before driving (cold tires give the accurate reading), and match the PSI on the door-jamb sticker — not the number on the tire sidewall."
      },
      {
        q: 'Is it worth the drive from my area for a maintenance check?',
        a: "Most of our regulars come from within a 15-minute drive — Jonesboro, Morrow, Forest Park, Lake City, Riverdale, Stockbridge, parts of McDonough and Rex. If you're farther out, call us and we'll give you an honest answer on whether it makes sense versus a shop closer to you."
      }
    ]
  }
];
