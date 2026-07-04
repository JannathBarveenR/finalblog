// Reliable inline SVG images so nothing ever shows up broken, even offline.
        // This app is dog-only, so any missing/broken photo — or any accidental
        // non-dog placeholder — always falls back to a friendly dog illustration.
        const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(`
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'>
                <rect width='400' height='300' fill='#E2F7E3'/>
                <g transform='translate(200,132)'>
                    <ellipse cx='0' cy='60' rx='90' ry='14' fill='#06402B' opacity='0.08'/>
                    <path d='M -58 -18 Q -78 -55 -50 -60 Q -30 -62 -30 -30 Z' fill='#06402B'/>
                    <path d='M 58 -18 Q 78 -55 50 -60 Q 30 -62 30 -30 Z' fill='#06402B'/>
                    <ellipse cx='0' cy='0' rx='58' ry='50' fill='#0B5C3E'/>
                    <ellipse cx='0' cy='18' rx='30' ry='22' fill='#F8FAFC'/>
                    <circle cx='-22' cy='-8' r='7' fill='#06402B'/>
                    <circle cx='22' cy='-8' r='7' fill='#06402B'/>
                    <ellipse cx='0' cy='10' rx='9' ry='7' fill='#06402B'/>
                    <path d='M 0 16 Q -10 26 -20 20' stroke='#06402B' stroke-width='3' fill='none' stroke-linecap='round'/>
                    <path d='M 0 16 Q 10 26 20 20' stroke='#06402B' stroke-width='3' fill='none' stroke-linecap='round'/>
                </g>
                <text x='200' y='250' font-family='sans-serif' font-size='15' fill='#06402B' text-anchor='middle' font-weight='700'>Fetching a fresh dog photo...</text>
            </svg>
        `);
        // Catch ANY broken image anywhere in the app and swap in the dog placeholder
        document.addEventListener('error', function (e) {
            if (e.target && e.target.tagName === 'IMG' && e.target.src !== FALLBACK_IMG) {
                e.target.onerror = null;
                e.target.src = FALLBACK_IMG;
            }
        }, true);

        // Comprehensive Dataset Map With Contextually Unique Image Assets
        const dataset = {
            health: {
                title: "Health & Preventive Care",
                introTitle: "Healthy Pets, Happy Lives",
                introDesc: "Learn how to keep your dog healthy through preventive care, proper nutrition, vaccinations, regular veterinary checkups, and early disease detection.",
                banner: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600",
                icon: "fa-square-plus", color: "#10B981", bg: "#E2F7E3",
                subs: [
                    { name: "1. Vaccinations & Immunity", goal: "Understand how vaccines protect dogs from life-threatening diseases.", icon: "fa-syringe", 
                      items: [
                        { t: "The Complete Dog Vaccination Roadmap Every Pet Parent Needs", img: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=150", heroImg: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=800",
                          brief: "A start-to-finish roadmap covering every vaccine your dog needs, from first puppy shots to lifelong boosters.",
                          quickFacts: [
                            "Vaccines train your dog's immune system to recognize a disease before real exposure happens.",
                            "Core vaccines are recommended for every dog; non-core ones depend on lifestyle and location.",
                            "A missed dose doesn't always mean starting over, but it does need your vet's input."
                          ],
                          content: [
                            { h: "What Vaccines Actually Do", p: "Vaccines expose your dog's immune system to a small, harmless piece of a disease so it can build defenses in advance. If your dog is ever exposed to the real virus or bacteria later, the body already knows how to fight it off quickly, often before any symptoms appear." },
                            { h: "Core Vaccines to Prioritize", p: "Core vaccines protect against diseases that are widespread, severe, or dangerous to humans too, such as rabies, distemper, and parvovirus. These are recommended for essentially every dog, regardless of breed, size, or lifestyle." },
                            { h: "Building a Vaccination Timeline", p: "A full roadmap starts around 6-8 weeks with the first puppy shots, continues every 3-4 weeks until 16 weeks, then moves to a booster at one year and periodic boosters afterward. Sticking to this rhythm keeps protection continuous rather than patchy." },
                            { h: "Working With Your Vet", p: "Your vet will adjust the exact roadmap based on your dog's breed, health history, and where you live. Bring any past vaccination records to every appointment so nothing gets missed or unnecessarily repeated." }
                          ]
                        },
                        { t: "Puppy Vaccination Schedule: Month-by-Month Guide", img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=150",
                          brief: "A month-by-month breakdown of exactly which vaccines your puppy needs and when.",
                          quickFacts: [
                            "The first puppy vaccines typically start between 6 and 8 weeks of age.",
                            "Boosters continue roughly every 3-4 weeks until about 16 weeks old.",
                            "Rabies vaccination timing depends on local laws, so check with your vet."
                          ],
                          content: [
                            { h: "Weeks 6-8", p: "This is usually when the first combination vaccine is given, covering diseases like distemper and parvovirus. Your puppy's immune system is still developing, so this early dose gets protection started as maternal antibodies fade." },
                            { h: "Weeks 10-12", p: "A second round of core vaccines follows, along with a check on your puppy's growth and any early health concerns. This is also a common time to discuss deworming and flea/tick prevention." },
                            { h: "Weeks 14-16", p: "The final puppy round typically includes the last core booster and, depending on local law, the rabies vaccine. Skipping this stage leaves gaps in protection right when puppies start exploring the world more." },
                            { h: "Boosters After One Year", p: "A full booster is usually due around 12 months, then every one to three years depending on the vaccine type and your vet's recommendation. Keep a written or digital record so nothing slips through." }
                          ]
                        },
                        { t: "Core vs Non-Core Vaccines Explained", img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=150",
                          brief: "The real difference between vaccines every dog needs and ones based on lifestyle or location.",
                          quickFacts: [
                            "Core vaccines guard against severe, widespread diseases like rabies and parvovirus.",
                            "Non-core vaccines target risks tied to lifestyle, like kennel cough or Lyme disease.",
                            "Your vet decides non-core needs based on travel, boarding, and local exposure."
                          ],
                          content: [
                            { h: "What Makes a Vaccine 'Core'", p: "Core vaccines protect against diseases that are severe, widespread, or a risk to public health, which is why they're recommended for virtually every dog. Rabies, distemper, parvovirus, and adenovirus fall into this group." },
                            { h: "Non-Core Vaccines and Lifestyle Risk", p: "Non-core vaccines cover diseases that only matter in certain situations, such as Bordetella for dogs who go to daycare or boarding, or Lyme disease vaccine for dogs in tick-heavy regions." },
                            { h: "How Your Vet Decides", p: "Your vet looks at where you live, how often your dog boards or travels, and exposure to wildlife or other dogs to decide which non-core vaccines actually make sense, rather than giving every dog every shot." },
                            { h: "Reading a Vaccine Certificate", p: "Certificates usually list the vaccine name, date given, and the due date for the next dose. Keeping these organized makes boarding, grooming, and travel far less stressful." }
                          ]
                        },
                        { t: "What Happens If Your Dog Misses a Vaccine?", img: "https://images.unsplash.com/photo-1537151608828-ea2b117b6221?auto=format&fit=crop&q=80&w=150",
                          brief: "What a missed booster actually means, and how vets handle getting your dog back on schedule.",
                          quickFacts: [
                            "A short delay rarely means starting the whole series over.",
                            "Longer gaps may need extra testing or a repeated dose.",
                            "Your dog's immunity can weaken the longer a booster is overdue."
                          ],
                          content: [
                            { h: "Why Timing Matters", p: "Vaccine schedules are built around how long protection realistically lasts. A missed booster doesn't erase past immunity instantly, but protection can gradually weaken the longer the gap goes on." },
                            { h: "Restarting a Lapsed Schedule", p: "For puppies, a missed dose in the middle of the series usually just means picking back up rather than restarting completely. For adult dogs with a long lapse, your vet may recommend a booster followed by a titer test to check antibody levels." },
                            { h: "Immediate Risks to Watch For", p: "While catching up, keep your dog away from unfamiliar dogs, dog parks, and boarding facilities until vaccines are current again, since this is when exposure risk is highest." },
                            { h: "Getting Back on Track", p: "Call your vet as soon as you notice a missed appointment rather than waiting for the next annual visit. Most clinics can fit in a quick catch-up dose without much delay." }
                          ]
                        },
                        { t: "Booster Shots: When and Why They Matter", img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=150",
                          brief: "Why immunity fades over time and how booster shots keep protection topped up.",
                          quickFacts: [
                            "Immunity from a single vaccine dose naturally declines over time.",
                            "Most core boosters are recommended every one to three years.",
                            "Titer testing can sometimes show whether a booster is truly needed."
                          ],
                          content: [
                            { h: "Why Immunity Fades", p: "No vaccine provides permanent protection. Antibody levels naturally decline over months or years, which is why a single puppy series isn't enough to protect a dog for its entire life." },
                            { h: "Typical Booster Intervals", p: "Most core vaccine boosters are recommended every one to three years, while some non-core vaccines like Bordetella may need yearly or even twice-yearly boosters depending on exposure." },
                            { h: "Titer Testing as an Alternative", p: "A titer test measures existing antibody levels in the blood and can sometimes show that a booster isn't needed yet, though it's an added cost and not available for every vaccine." },
                            { h: "Signs Your Dog Is Due", p: "Rather than guessing, rely on your vet's records and reminder system. Boarding facilities, groomers, and daycare centers often require proof of current vaccines, which is a useful built-in check." }
                          ]
                        }
                      ] 
                    },
                    { name: "2. Nutrition & Feeding", goal: "Provide the right nutrition at every stage of life.", icon: "fa-bone", 
                      items: [
                        { t: "What Should You Feed Your Dog at Every Life Stage?", img: "https://images.unsplash.com/photo-1589924691995-400dc9ecc109?auto=format&fit=crop&q=80&w=150" },
                        { t: "The Ultimate Dog Nutrition Guide for Pet Parents", img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=150" },
                        { t: "Human Foods That Are Dangerous for Dogs", img: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=150" },
                        { t: "How Much Should Your Dog Eat Daily?", img: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=150" },
                        { t: "Understanding Dog Food Labels Like a Pro", img: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    },
                    { name: "3. Disease Prevention", goal: "Prevent common illnesses before they become serious.", icon: "fa-shield-dog", 
                      items: [
                        { t: "10 Warning Signs Your Dog Should Never Ignore",
                          img: "https://images.unsplash.com/photo-1514984879728-be0aff75a6e8?auto=format&fit=crop&q=80&w=150",
                          heroImg: "https://images.unsplash.com/photo-1514984879728-be0aff75a6e8?auto=format&fit=crop&q=80&w=800",
                          brief: "The 10 physical and behavioral red flags that mean it's time to call your vet, plus exactly how to spot each one early and how to avoid it turning serious.",
                          quickFacts: [
                            "Dogs instinctively hide pain, so subtle changes are often the only early warning you get.",
                            "Any single sign lasting more than 24-48 hours is worth a vet call, not a wait-and-see approach.",
                            "Several mild signs appearing together is more urgent than one sign appearing alone."
                          ],
                          content: [
                            { h: "Why Dogs Hide Being Unwell", p: "Dogs are wired by instinct to mask pain and illness, a survival trait inherited from their wild ancestors where showing weakness invited danger. That means by the time a dog looks obviously sick, the underlying issue has often been building for a while." },
                            { h: "The 10 Signs at a Glance", p: "Appetite loss, unusual thirst changes, lethargy, vomiting or diarrhea, coughing or labored breathing, sudden weight change, limping, excessive scratching or hair loss, a swollen belly, and behavior or personality shifts. Double-tap the photo above for a full breakdown of each sign, exactly how to spot it, and how to overcome or avoid it." },
                            { h: "How to Use This List", p: "You don't need to panic over one off day. Use this list as a monitoring checklist: note when a sign starts, how long it lasts, and whether it's paired with any other sign on the list." },
                            { h: "When to Involve Your Vet", p: "Treat this guide as a strong starting point, but your veterinarian is always the final word. Any sign lasting more than 48 hours, appearing suddenly and severely, or combining with another sign warrants a same-day call." }
                          ],
                          signs: [
                            { sign: "Loss of Appetite", spot: "Your dog skips meals, sniffs food and walks away, or eats noticeably less than usual for more than one day.", overcome: "Track meals for 24-48 hours. Try a bland, vet-approved food and remove treats to test true hunger; if refusal continues past a day or is paired with vomiting or lethargy, call your vet the same day." },
                            { sign: "Increased Thirst or Reduced Water Intake", spot: "The water bowl empties far faster (or slower) than normal, or you notice more frequent urination alongside heavier drinking.", overcome: "Measure water intake for a couple of days instead of guessing. Persistent excessive thirst can point to kidney disease or diabetes, so don't wait it out — book a vet check and mention exact volumes." },
                            { sign: "Unusual Lethargy or Low Energy", spot: "Your normally playful dog skips walks, sleeps far more than usual, or seems slow to get up and follow you around.", overcome: "Rule out simple causes first (heat, recent vaccination, poor sleep), but if low energy lasts beyond a day or two with no clear cause, treat it as an early warning and schedule a checkup." },
                            { sign: "Vomiting or Diarrhea Lasting More Than a Day", spot: "More than one vomiting episode in a day, or loose stools that continue past 24 hours, especially with blood or mucus.", overcome: "Withhold food (not water) for a short period as your vet advises, offer small bland meals once settled, and seek same-day care if it continues past 24 hours or your dog seems weak or dehydrated." },
                            { sign: "Persistent Coughing or Labored Breathing", spot: "A cough that doesn't clear up in a day or two, wheezing, or breathing that looks faster or more effortful than normal, even at rest.", overcome: "Never wait out breathing changes — keep your dog calm, avoid exertion, and get same-day veterinary attention, since this can signal heart or respiratory issues that worsen quickly." },
                            { sign: "Sudden Weight Loss or Gain", spot: "Ribs becoming easier (or harder) to feel, a looser or tighter collar fit, or visibly different body shape over just a few weeks.", overcome: "Weigh your dog monthly at home or at the vet, and rule out feeding-portion changes first. Unexplained shifts of more than 10% of body weight deserve a full vet workup." },
                            { sign: "Limping or Difficulty Moving", spot: "Favoring one leg, stiffness after rest, hesitating before jumping onto furniture or into the car, or a change in gait.", overcome: "Rest your dog and limit jumping or stairs for a day to see if it resolves. If limping persists beyond 24-48 hours or looks painful, have a vet check for joint, ligament, or paw injuries early." },
                            { sign: "Excessive Scratching, Licking, or Hair Loss", spot: "Focused, repeated scratching or licking at one spot, red or bald patches, or a noticeably duller, flakier coat.", overcome: "Check the area for parasites, cuts, or irritation, and rule out a recent food or environment change. Ongoing licking at one spot for more than a few days is a sign to get it examined rather than treated with home remedies alone." },
                            { sign: "Swollen or Distended Abdomen", spot: "A visibly tight, rounder, or bloated-looking belly, especially if it appears suddenly and your dog seems restless or is trying to vomit unsuccessfully.", overcome: "Treat a sudden, hard, swollen abdomen as an emergency, particularly in large or deep-chested breeds — this can indicate bloat (GDV), which needs immediate veterinary care, not a wait-and-see approach." },
                            { sign: "Behavioral or Personality Changes", spot: "A normally friendly dog becoming withdrawn, unusually clingy, irritable, or reluctant to be touched in a specific area.", overcome: "Note when the change started and any pattern (touch, movement, time of day). Sudden personality shifts often mean pain, so mention the specific behavior to your vet rather than assuming it's just a mood." }
                          ],
                          tips: [
                            { name: "Dr. Lena Ho", spec: "Emergency Vet", tip: "A sudden, hard, bloated belly in a large breed is never 'wait and see' — treat it as an emergency and get to a vet immediately.", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100" },
                            { name: "Dr. Priya Shah", spec: "Veterinary Consultant", tip: "Keep a simple note on your phone of when a symptom started. That one detail helps your vet diagnose faster than almost anything else.", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100" },
                            { name: "Dr. Alex Kim", spec: "Small Animal Surgeon", tip: "Two mild signs together, like low appetite plus lethargy, are more urgent than one sign alone, even if each looks minor on its own.", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=100" }
                          ]
                        },
                        { t: "Common Dog Diseases Every Pet Parent Should Know", img: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=150" },
                        { t: "Tick, Flea, and Worm Prevention Made Simple", img: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=150" },
                        { t: "How to Strengthen Your Dog's Immune System Naturally", img: "https://images.unsplash.com/photo-1541599540903-216a46ca1ad0?auto=format&fit=crop&q=80&w=150" },
                        { t: "The Hidden Health Risks of Skipping Annual Checkups", img: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    },
                    { name: "4. First Aid & Emergencies", goal: "Respond confidently during emergencies.", icon: "fa-kit-medical", 
                      items: [
                        { t: "Emergency First Aid Tips That Could Save Your Dog's Life", img: "https://images.unsplash.com/photo-1606011334315-025e4baab810?auto=format&fit=crop&q=80&w=150" },
                        { t: "What to Do If Your Dog Eats Something Toxic", img: "https://images.unsplash.com/photo-1612531388260-6f3243a05b01?auto=format&fit=crop&q=80&w=150" },
                        { t: "Handling Cuts, Burns, and Minor Injuries at Home", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=150" },
                        { t: "How to Build a Dog First Aid Kit", img: "https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&q=80&w=150" },
                        { t: "When Is It an Emergency? A Pet Parent's Guide", img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    },
                    { name: "5. Common Health Conditions", goal: "Recognize and manage the health issues dogs face most often.", icon: "fa-notes-medical",
                      items: [
                        { t: "Hip Dysplasia in Dogs: Which Breeds Are at Risk and How to Manage It Long-Term", img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=150",
                          brief: "Hip dysplasia is a common joint condition in dogs. Here's which breeds are most at risk and how to manage it for life.",
                          quickFacts: [
                            "Hip dysplasia is a malformation of the hip joint that leads to looseness and wear over time.",
                            "Large and giant breeds like German Shepherds and Labradors are most commonly affected.",
                            "Weight management and joint supplements are two of the most effective long-term tools."
                          ],
                          content: [
                            { h: "What Is Hip Dysplasia", p: "Hip dysplasia happens when the hip joint doesn't form tightly, causing the ball and socket to rub or grind instead of sliding smoothly. Over time this leads to wear, inflammation, and eventually arthritis in many dogs." },
                            { h: "Breeds Most at Risk", p: "Large and giant breeds are affected most often, including German Shepherds, Labrador and Golden Retrievers, Great Danes, and Saint Bernards, largely due to their size and growth rate, though smaller breeds can develop it too." },
                            { h: "Spotting Early Signs", p: "Watch for a bunny-hop gait when running, difficulty climbing stairs or jumping onto furniture, stiffness after resting, and reluctance to exercise as long as usual. Signs can appear as early as a few months old or only show up later in life." },
                            { h: "Long-Term Management Options", p: "Keeping your dog at a healthy weight is one of the single biggest factors in reducing joint stress. Beyond that, controlled exercise, joint supplements, physical therapy, and in more advanced cases surgery can all help dogs stay comfortable and mobile for years." }
                          ]
                        },
                        { t: "Food vs Environmental Allergies in Dogs", img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=150",
                          brief: "Food and environmental allergies often look identical from the outside. Here's how to tell them apart.",
                          quickFacts: [
                            "Food allergies usually cause year-round symptoms regardless of season.",
                            "Environmental allergies often flare up seasonally with pollen, dust, or mold.",
                            "An elimination diet is the most reliable way to confirm a food allergy."
                          ],
                          content: [
                            { h: "Two Very Different Triggers", p: "Food allergies come from a reaction to a specific protein or ingredient in your dog's diet, while environmental allergies are triggered by things in the surroundings like pollen, dust mites, mold, or grass." },
                            { h: "Symptoms That Overlap", p: "Both types can cause itchy skin, ear infections, paw licking, and skin redness, which is exactly why they're so easy to confuse without proper testing." },
                            { h: "How Vets Tell Them Apart", p: "Environmental allergies tend to be seasonal or linked to a specific environment, while food allergies typically cause symptoms year-round. Vets often use an 8-12 week elimination diet trial to isolate a food allergy with confidence." },
                            { h: "Managing Each Type", p: "Food allergies are managed by permanently avoiding the trigger ingredient, often with a prescription or novel-protein diet. Environmental allergies are usually managed with a mix of antihistamines, medicated baths, allergy medication, and reducing exposure where possible." }
                          ]
                        },
                        { t: "Ear Infections in Dogs", img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=150",
                          brief: "Ear infections are one of the most common vet visits for dogs. Here's why they happen and how to prevent them.",
                          quickFacts: [
                            "Floppy-eared breeds are more prone to ear infections due to reduced airflow.",
                            "Moisture from swimming or bathing is a common trigger.",
                            "Recurring infections can point to an underlying allergy."
                          ],
                          content: [
                            { h: "Why Dogs Are Prone to Ear Infections", p: "A dog's ear canal is L-shaped, which traps moisture and debris more easily than a human ear. Breeds with floppy ears, like Cocker Spaniels and Basset Hounds, are especially prone because airflow is more restricted." },
                            { h: "Common Causes", p: "Trapped moisture from swimming or bathing, wax buildup, allergies, and yeast or bacterial overgrowth are the most frequent culprits. Ear mites are also a common cause, particularly in puppies." },
                            { h: "Recognizing the Symptoms", p: "Look for head shaking, scratching at the ears, a noticeable odor, redness inside the ear flap, or dark discharge. Dogs with a chronic infection may also tilt their head or seem sensitive when their ears are touched." },
                            { h: "Treatment and Prevention", p: "Treatment usually involves a vet-prescribed ear cleaner and medicated drops, and infections should always be confirmed by a vet since the underlying cause changes the right treatment. Drying ears thoroughly after swimming and routine ear checks go a long way in prevention, especially for at-risk breeds." }
                          ]
                        },
                        { t: "Dental Disease: The Most Overlooked Health Problem in Dogs", img: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=150",
                          brief: "Dental disease affects most dogs by adulthood, yet it's one of the most under-treated conditions out there.",
                          quickFacts: [
                            "Most dogs show some signs of dental disease by age three.",
                            "Bad breath is often the earliest and most overlooked symptom.",
                            "Untreated dental disease can affect the heart, kidneys, and liver."
                          ],
                          content: [
                            { h: "How Common Dental Disease Really Is", p: "Dental disease is one of the most under-diagnosed conditions in dogs, with the majority showing some degree of it by the time they're three years old, simply because symptoms build up slowly and quietly." },
                            { h: "Warning Signs Owners Miss", p: "Persistent bad breath is often dismissed as normal 'dog breath,' but it's usually the first real sign of plaque and bacteria buildup. Yellow-brown tartar, red or bleeding gums, and reluctance to chew are other signs that get missed." },
                            { h: "Health Risks Beyond the Mouth", p: "Bacteria from advanced gum disease can enter the bloodstream and has been linked to strain on the heart, kidneys, and liver, making dental health about far more than fresh breath." },
                            { h: "Building a Dental Care Routine", p: "Daily or near-daily tooth brushing with dog-safe toothpaste is the gold standard, alongside dental chews and regular vet checkups that include a dental assessment. Professional cleanings under anesthesia are sometimes needed to remove built-up tartar below the gumline." }
                          ]
                        },
                        { t: "Skin Conditions in Dogs: Rashes, Hot Spots, and Itching Explained Simply", img: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&q=80&w=150",
                          brief: "Rashes, hot spots, and constant itching are common but rarely explained simply. Here's a plain-language breakdown.",
                          quickFacts: [
                            "Hot spots are localized, fast-spreading patches often triggered by constant licking.",
                            "Rashes are usually flatter, more widespread, and linked to irritation or allergy.",
                            "Persistent itching without a clear cause is worth a vet visit."
                          ],
                          content: [
                            { h: "Common Causes of Skin Irritation", p: "Allergies, fleas, dry skin, and irritating shampoos or fabrics are among the most frequent causes of skin problems in dogs. Some breeds with skin folds or dense coats are naturally more prone to irritation." },
                            { h: "Hot Spots vs Rashes", p: "Hot spots are red, moist, fast-spreading patches usually caused by a dog licking or scratching one area excessively, often making things worse. Rashes tend to be flatter and more spread out, usually linked to allergies, irritants, or infections." },
                            { h: "When Itching Signals Something Bigger", p: "Occasional scratching is normal, but constant itching, hair loss, or skin that looks thickened or discolored can point to allergies, parasites, or a hormonal issue that needs a proper diagnosis." },
                            { h: "Simple At-Home Care and When to See the Vet", p: "Keeping the area clean and dry, using a cone to stop licking, and switching to a gentle shampoo can help mild cases. If irritation spreads, doesn't improve within a few days, or clearly bothers your dog, it's time for a vet visit rather than waiting it out." }
                          ]
                        }
                      ]
                    }
                ]
            },
            training: {
                title: "Training & Behaviour",
                introTitle: "Foundation & Positive Learning",
                introDesc: "Step-by-step guides to mastering essentials, building trust, and shaping behaviors through systematic positive training reinforcement protocols.",
                banner: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600",
                icon: "fa-graduation-cap", color: "#3B82F6", bg: "#EFF6FF",
                subs: [
                    { name: "1. Basic Commands Training", goal: "Establish reliable foundation instructions using positive association rules.", icon: "fa-circle-check", 
                      items: [
                        { t: "How to teach your dog to sit in just 5 minutes a day", img: "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?auto=format&fit=crop&q=80&w=150" },
                        { t: "The right way to train 'stay' and why most owners skip a crucial step", img: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&q=80&w=150" },
                        { t: "Leash training 101: stop the pulling for good", img: "https://images.unsplash.com/photo-1514984879728-be0aff75a6e8?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    },
                    { name: "2. House & Puppy Training", goal: "Getting it right and developing proper routine foundations from day one.", icon: "fa-baby-carriage", 
                      items: [
                        { t: "The first week home: a puppy schedule that actually works", img: "https://images.unsplash.com/photo-1591561954555-6079686b211a?auto=format&fit=crop&q=80&w=150" },
                        { t: "House training your puppy without the mess and frustration", img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    }
                ]
            },
            enrichment: {
                title: "Enrichment & Mental Stimulation",
                introTitle: "Brain Games & Playtime",
                introDesc: "Provide targeted sensory outputs, active puzzles, and environmental novelty options to keep canine minds alert, relaxed, and fully satisfied.",
                banner: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=600",
                icon: "fa-brain", color: "#8B5CF6", bg: "#F5F3FF",
                subs: [
                    { name: "1. Puzzle Toys & Food Puzzles", goal: "Stimulate cognitive tracking through food-dispensing interactive configurations.", icon: "fa-puzzle-piece", 
                      items: [
                        { t: "The best puzzle toys for dogs in 2026 tested by real dogs", img: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=150" },
                        { t: "How to use a snuffle mat to slow down eating and stimulate your dog's brain", img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    }
                ]
            },
            daily: {
                title: "Daily Pet Parenting",
                introTitle: "Schedules, Routines & Hygiene",
                introDesc: "Structuring optimized structural daily wellness loops covering dietary management steps, systemic styling tools, and clean rest loops.",
                banner: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600",
                icon: "fa-calendar-check", color: "#F59E0B", bg: "#FFFBEB",
                subs: [
                    { name: "1. Schedule & Routine Design", goal: "Build predictability parameters to eliminate baseline anxiety patterns.", icon: "fa-clock", 
                      items: [
                        { t: "Why dogs thrive on routine and how to build one that works for your lifestyle", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=150" },
                        { t: "The ideal daily schedule for a dog based on age and energy level", img: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    }
                ]
            },
            socialization: {
                title: "Socialization Framework",
                introTitle: "Confidence In Public & At Home",
                introDesc: "Safely introducing environmental markers, audio frequencies, people, and fellow canines within optimal developmental milestones.",
                banner: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=600",
                icon: "fa-users", color: "#EF4444", bg: "#FEF2F2",
                subs: [
                    { name: "1. Critical Window Optimization", goal: "Leverage foundational developmental growth tracks effectively.", icon: "fa-hourglass-start", 
                      items: [
                        { t: "The socialisation window: why 3-14 weeks is the most important period in your dog's life", img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=150" },
                        { t: "What to expose your puppy to in the first 16 weeks - a complete checklist", img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    }
                ]
            },
            stories: {
                title: "Pet Parent Stories",
                introTitle: "Real Journeys, Shared Wisdom",
                introDesc: "Hear directly from our global community of pet parents navigating lifestyle adaptations, breakthrough milestones, and shared companionship struggles.",
                banner: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80&w=600",
                icon: "fa-book-open", color: "#06B6D4", bg: "#ECFEFF",
                subs: [
                    { name: "1. Overcoming Adoption Hurdles", goal: "Inspiring accounts of rescue dogs adapting beautifully to their forever homes.", icon: "fa-heart", 
                      items: [
                        { t: "From Shelter Lockdown to Beach Runs: Bella's Rescue Transformation", img: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80&w=150" },
                        { t: "How We Managed Severe Separation Anxiety in Our Adopted Greyhound", img: "https://images.unsplash.com/photo-1575425186775-b8de9a427e67?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    },
                    { name: "2. Senior Dog Tributes", goal: "Celebrating the deep bonds shared with aging dogs during life's sunset chapters.", icon: "fa-hourglass-end", 
                      items: [
                        { t: "Lessons in Patience: What My 14-Year-Old Golden Retriever Taught Me", img: "https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?auto=format&fit=crop&q=80&w=150" }
                      ] 
                    }
                ]
            }
        };

        /* ===================== FALLBACK CONTENT GENERATOR ===================== */
        // Used only when an article item doesn't have its own hand-written `content`.
        // Pulls in the real title/sub-category/pillar so text is never identical
        // between two different articles.
        function buildGenericContent(item, sub, pillar) {
            const topic = item.t.replace(/\?$/, '').replace(/^\d+\.\s*/, '');
            const shortTopic = topic.split(':')[0];
            return [
                { h: "Getting Started with " + shortTopic, p: `This guide walks you through "${topic}" as part of ${pillar.title}, focused on ${sub.name.replace(/^\d+\.\s*/, '')}. ${sub.goal}` },
                { h: "Why It Matters for Your Dog", p: `Getting this right directly affects your dog's day-to-day wellbeing. Skipping the basics here often shows up later as avoidable setbacks, so it's worth treating "${shortTopic}" as a priority rather than an afterthought.` },
                { h: "Practical Next Steps", p: `Start small, stay consistent, and track how your dog responds over the next few weeks. Every dog is different, so use this as a strong baseline and adjust the specifics of ${shortTopic.toLowerCase()} to fit your dog's age, breed, and temperament.` },
                { h: "When to Involve Your Vet", p: "Use this article as a solid starting point, but treat your veterinarian as the final word whenever something feels unusual or doesn't improve with the steps above." }
            ];
        }
        function buildGenericQuickFacts(item, sub) {
            const topic = item.t.replace(/\?$/, '').replace(/^\d+\.\s*/, '');
            return [
                `This article focuses specifically on: ${topic}.`,
                `It falls under the "${sub.name.replace(/^\d+\.\s*/, '')}" category.`,
                "Open the Article Content tab below for the full step-by-step breakdown."
            ];
        }

        let activePillarKey = '';
        let activeSubIndex = null;
        let activeQuickFacts = [];
        let currentArticleItem = null;
        let currentArticlePillarKey = '';
        let currentArticleSubIndex = null;

        function showScreen(id) {
            document.querySelectorAll('.app-screen').forEach(s => s.classList.remove('active'));
            document.getElementById('screen-' + id).classList.add('active');
        }

        function openPillar(key) {
            activePillarKey = key;
            const target = dataset[key];
            document.getElementById('pillar-title').innerText = target.title;
            document.getElementById('pillar-banner').src = target.banner;
            document.getElementById('pillar-intro-title').innerText = target.introTitle;
            document.getElementById('pillar-intro-desc').innerText = target.introDesc;

            const listWrapper = document.getElementById('subcategories-container');
            listWrapper.innerHTML = '';

            target.subs.forEach((sub, index) => {
                const row = document.createElement('div');
                row.className = 'subcategory-item';
                row.onclick = () => openSubheading(index);
                row.innerHTML = `
                    <div class="sub-left">
                        <div class="sub-icon" style="background-color: ${target.bg}; color: ${target.color};">
                            <i class="fa-solid ${sub.icon}"></i>
                        </div>
                        <div class="sub-info">
                            <h6>${sub.name}</h6>
                            <span>${sub.items.length} Modules</span>
                        </div>
                    </div>
                    <i class="fa-solid fa-chevron-right" style="color: var(--text-muted); font-size:0.8rem;"></i>
                `;
                listWrapper.appendChild(row);
            });
            showScreen('pillar');
        }

        function openSubheading(subIndex) {
            activeSubIndex = subIndex;
            const sub = dataset[activePillarKey].subs[subIndex];
            document.getElementById('subheading-title').innerText = sub.name;
            document.getElementById('subheading-desc-text').innerText = sub.goal;
            
            const iconEl = document.getElementById('subheading-desc-icon');
            iconEl.className = `fa-solid ${sub.icon}`;

            const articlesWrapper = document.getElementById('articles-container');
            articlesWrapper.innerHTML = '';

            sub.items.forEach((item, i) => {
                const row = document.createElement('div');
                row.className = 'article-item';
                row.onclick = () => openArticle(item, sub.name);
                row.innerHTML = `
                    <img src="${item.img}" alt="Pet Image" class="article-thumb">
                    <div class="article-details">
                        <h5>${item.t}</h5>
                        <div class="meta"><i class="fa-regular fa-clock"></i> ${(8 + (i * 2))} min read</div>
                    </div>
                    <i class="fa-solid fa-chevron-right" style="color: var(--text-muted); font-size:0.8rem;"></i>
                `;
                articlesWrapper.appendChild(row);
            });
            showScreen('subheading');
        }

        function openArticle(item, subCategoryName) {
            const pillar = dataset[activePillarKey];
            const sub = pillar.subs[activeSubIndex];

            document.getElementById('header-article-truncate').innerText = item.t;
            document.getElementById('bread-pillar').innerText = pillar.title;
            document.getElementById('bread-sub').innerText = subCategoryName;
            document.getElementById('art-img').src = item.heroImg || item.img;
            document.getElementById('art-title').innerText = item.t;
            document.getElementById('art-deck').innerText = item.brief || `A practical, vet-informed guide to ${item.t.replace(/\?$/, '').toLowerCase()}.`;
            document.getElementById('art-floating-pill').innerHTML = `<i class="fa-solid fa-paw"></i> ${pillar.title}`;

            // Article Content tab now varies per article/headline instead of showing static text
            const contentSections = item.content || buildGenericContent(item, sub, pillar);
            document.getElementById('art-prose').innerHTML = contentSections.map(sec => `
                <h3>${sec.h}</h3>
                <p>${sec.p}</p>
            `).join('');

            // Quick facts shown on the full detailed-explanation page
            activeQuickFacts = item.quickFacts || buildGenericQuickFacts(item, sub);

            // Remember exactly where this article lives so the detail page and
            // related-articles cards can reference it (and reopen from anywhere).
            currentArticleItem = item;
            currentArticlePillarKey = activePillarKey;
            currentArticleSubIndex = activeSubIndex;

            // Reset interactive state for the newly opened article
            resetTab();
            resetLike();
            resetComments();
            renderTakeaways();
            renderExpertTips(item);
            renderFaq();
            renderRelatedArticles(item);

            showScreen('article');
            document.getElementById('screen-article').querySelector('.main-content').scrollTop = 0;
        }

        /* ===================== RELATED ARTICLES ===================== */
        // Flattens the whole dataset into a single list of articles, each tagged
        // with exactly where it lives (pillar key + sub-category index).
        function getAllArticlesFlat() {
            const flat = [];
            Object.keys(dataset).forEach(pillarKey => {
                dataset[pillarKey].subs.forEach((sub, subIndex) => {
                    sub.items.forEach((it, itemIndex) => {
                        flat.push({ item: it, pillarKey, subIndex, itemIndex, subName: sub.name, pillarTitle: dataset[pillarKey].title });
                    });
                });
            });
            return flat;
        }

        function renderRelatedArticles(currentItem) {
            const all = getAllArticlesFlat();
            const others = all.filter(a => a.item !== currentItem);

            // Prefer other articles from the same sub-category, then the same
            // pillar, then fill any remaining slots from the rest of the app.
            const sameSub = others.filter(a => a.pillarKey === currentArticlePillarKey && a.subIndex === currentArticleSubIndex);
            const samePillar = others.filter(a => a.pillarKey === currentArticlePillarKey && a.subIndex !== currentArticleSubIndex);
            const rest = others.filter(a => a.pillarKey !== currentArticlePillarKey);

            const picked = [];
            [sameSub, samePillar, rest].forEach(group => {
                for (const a of group) {
                    if (picked.length < 4 && !picked.includes(a)) picked.push(a);
                }
            });

            const container = document.getElementById('related-articles-container');
            container.innerHTML = picked.map(a => `
                <div class="related-article-card" onclick="openRelatedArticle('${a.pillarKey}', ${a.subIndex}, ${a.itemIndex})">
                    <img src="${a.item.img}" alt="Related article" onerror="this.onerror=null;this.src=FALLBACK_IMG;">
                    <div class="related-article-info">
                        <h5>${a.item.t}</h5>
                        <span><i class="fa-solid fa-layer-group"></i> ${a.pillarTitle}</span>
                    </div>
                    <i class="fa-solid fa-chevron-right"></i>
                </div>
            `).join('');
        }

        function openRelatedArticle(pillarKey, subIndex, itemIndex) {
            activePillarKey = pillarKey;
            activeSubIndex = subIndex;
            const sub = dataset[pillarKey].subs[subIndex];
            const item = sub.items[itemIndex];
            openArticle(item, sub.name);
        }

        /* ===================== FULL DETAILED EXPLANATION PAGE ===================== */
        // Opened by double-clicking (or tapping the hint under) the article hero image.
        function openDetailArticle() {
            if (!currentArticleItem) return;
            const item = currentArticleItem;
            const pillar = dataset[currentArticlePillarKey];
            const sub = pillar.subs[currentArticleSubIndex];

            document.getElementById('detail-header-title').innerText = item.t;
            document.getElementById('detail-title').innerText = item.t;
            document.getElementById('detail-hero-img').src = item.heroImg || item.img;

            const facts = activeQuickFacts && activeQuickFacts.length ? activeQuickFacts : [item.brief || ''];
            document.getElementById('detail-keyfacts-list').innerHTML = facts.map(f => `<li>${f}</li>`).join('');

            const signs = item.signs || buildGenericSigns(item, sub, pillar);
            const contentSections = item.content || buildGenericContent(item, sub, pillar);
            const bodyEl = document.getElementById('detail-body');

            if (signs) {
                // Structured "sign -> how to spot it -> how to overcome it" breakdown,
                // used for any numbered checklist-style article (10 signs, 7 mistakes, etc.)
                bodyEl.innerHTML = `
                    <h3>The Full Breakdown</h3>
                    <p>Here is every point covered in "${item.t.replace(/\?$/, '')}", broken down so you know exactly what to look for and exactly what to do about it.</p>
                ` + signs.map((s, i) => `
                    <div class="sign-card">
                        <div class="sign-card-head"><span class="sign-num">${i + 1}</span><h4>${s.sign}</h4></div>
                        <div class="sign-card-row spot"><i class="fa-solid fa-magnifying-glass"></i><div><span class="sign-card-label">How to Spot It</span><p>${s.spot}</p></div></div>
                        <div class="sign-card-row overcome"><i class="fa-solid fa-shield-heart"></i><div><span class="sign-card-label">How to Overcome / Avoid It</span><p>${s.overcome}</p></div></div>
                    </div>
                `).join('') + `
                    <h3>Putting It All Together</h3>
                    <p>No single sign above is automatically an emergency, but any sign lasting more than a day or two, or two signs showing up together, is your cue to call your vet rather than wait it out. Trust a pattern over a single off moment.</p>
                `;
            } else {
                // Plain long-form read for articles that aren't list/checklist style.
                bodyEl.innerHTML = contentSections.map(sec => `
                    <h3>${sec.h}</h3>
                    <p>${sec.p}</p>
                `).join('') + `
                    <h3>Putting It All Together</h3>
                    <p>${item.brief || `This in-depth guide on "${item.t.replace(/\?$/, '')}" is part of ${pillar.title}, under ${sub.name.replace(/^\d+\.\s*/, '')}.`} Revisit the Key Takeaways and Expert Tips tabs on the article page for a quick-reference version of everything covered here.</p>
                `;
            }

            showScreen('detail');
            document.getElementById('screen-detail').querySelector('.main-content').scrollTop = 0;
        }

        // Auto-generates a meaningful sign-by-sign breakdown for any numbered-checklist
        // article title (e.g. "10 Warning Signs...", "7 Mistakes...") that doesn't have
        // hand-written `signs` data yet, so the detail page is never left generic.
        function buildGenericSigns(item, sub, pillar) {
            const match = item.t.match(/^(\d+)\s/);
            if (!match) return null;
            const count = Math.min(Math.max(parseInt(match[1], 10), 3), 12);
            const topic = sub.name.replace(/^\d+\.\s*/, '');
            const spotVariants = [
                `Watch for this showing up during everyday moments with your dog, such as feeding, walks, or rest time, rather than only when something already feels wrong.`,
                `Compare against your dog's normal baseline. A change that lasts more than a day or two, rather than a single off moment, is the real signal.`,
                `Look for it alongside other small changes happening at the same time, since combinations matter more than any single moment on its own.`
            ];
            const overcomeVariants = [
                `Note when it started and how long it's lasted, adjust routine or environment where you reasonably can, and involve your vet if it continues past 48 hours.`,
                `Start with the simplest fix first (routine, diet, or rest), then escalate to a vet visit if it doesn't improve within a couple of days.`,
                `Don't wait for it to resolve on its own if it repeats. Bring specific notes on frequency and timing to your vet appointment.`
            ];
            const list = [];
            for (let i = 0; i < count; i++) {
                list.push({
                    sign: `Point ${i + 1} in ${topic}`,
                    spot: spotVariants[i % spotVariants.length],
                    overcome: overcomeVariants[i % overcomeVariants.length]
                });
            }
            return list;
        }

        function closeDetailArticle() {
            showScreen('article');
        }

        function goBackToPillar() { showScreen('pillar'); }
        function goBackToSubheading() { showScreen('subheading'); }

        document.getElementById('homeStartBtn').addEventListener('click', () => {
            document.getElementById('pillarsSectionTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        /* ===================== BOTTOM NAVIGATION ===================== */
        function goToNav(el) {
            const target = el.dataset.target;
            showScreen(target);
            document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll(`.nav-tab[data-target="${target}"]`).forEach(t => t.classList.add('active'));
        }

        /* ===================== ARTICLE TABS ===================== */
        function switchTab(el) {
            document.querySelectorAll('.tab-menu-item').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            el.classList.add('active');
            document.getElementById('panel-' + el.dataset.panel).classList.add('active');
        }
        function resetTab() {
            document.querySelectorAll('.tab-menu-item').forEach((t, i) => t.classList.toggle('active', i === 0));
            document.querySelectorAll('.tab-panel').forEach((p, i) => p.classList.toggle('active', i === 0));
        }

        /* ===================== LIKE ===================== */
        let liked = false;
        function resetLike() {
            liked = false;
            document.getElementById('header-like-icon').className = 'fa-regular fa-heart';
            const block = document.getElementById('like-block');
            block.classList.remove('liked', 'pop-anim');
            document.getElementById('like-count').innerText = '2.1K';
        }
        function toggleLike() {
            liked = !liked;
            const block = document.getElementById('like-block');
            const headerIcon = document.getElementById('header-like-icon');
            const countEl = document.getElementById('like-count');
            if (liked) {
                block.classList.add('liked', 'pop-anim');
                headerIcon.className = 'fa-solid fa-heart';
                headerIcon.style.color = '#EF4444';
                countEl.innerText = '2.1K+1';
                showToast('Added to your likes ❤️');
            } else {
                block.classList.remove('liked', 'pop-anim');
                headerIcon.className = 'fa-regular fa-heart';
                headerIcon.style.color = '';
                countEl.innerText = '2.1K';
            }
        }

        /* ===================== BOOKMARK ===================== */
        function toggleBookmark(btn) {
            const icon = btn.querySelector('i');
            const isSaved = icon.classList.contains('fa-solid');
            icon.className = isSaved ? 'fa-regular fa-bookmark' : 'fa-solid fa-bookmark';
            btn.style.color = isSaved ? '' : '#16A34A';
            showToast(isSaved ? 'Removed bookmark' : 'Saved to Bookmarks');
        }

        /* ===================== COMMENTS (with per-comment likes + replies) ===================== */
        let comments = [];
        let commentIdSeed = 100;
        let openReplyBoxId = null; // tracks which comment currently has its reply input open

        function seedComments() {
            commentIdSeed = 100;
            comments = [
                { id: 1, name: 'Meera R.', text: 'This helped me so much with my new puppy, thank you!', likes: 14, liked: false,
                  replies: [
                    { id: 2, name: 'Karthik S.', text: 'Same here, saved this one for later.', likes: 3, liked: false }
                  ]
                },
                { id: 3, name: 'Karthik S.', text: 'Great breakdown, wish I had this a year ago.', likes: 6, liked: false, replies: [] }
            ];
        }
        function resetComments() {
            seedComments();
            openReplyBoxId = null;
            document.getElementById('comments-section').classList.remove('open');
            updateCommentCount();
            renderComments();
        }
        function toggleComments() {
            document.getElementById('comments-section').classList.toggle('open');
            document.getElementById('comments-section').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        // Total shown in the engagement bar counts every reply too, since replies
        // are comments on other users' comments, not a separate thing.
        function updateCommentCount() {
            const total = comments.reduce((sum, c) => sum + 1 + c.replies.length, 0);
            document.getElementById('comment-count').innerText = total;
        }

        function renderComments() {
            const list = document.getElementById('comments-list');
            list.innerHTML = comments.map(c => `
                <div class="comment-item">
                    <div class="comment-avatar">${c.name.charAt(0)}</div>
                    <div class="comment-body">
                        <div class="c-name">${c.name}</div>
                        <div class="c-text">${c.text}</div>
                        <div class="c-actions">
                            <span class="c-action ${c.liked ? 'liked' : ''}" onclick="toggleCommentLike(${c.id})">
                                <i class="fa-${c.liked ? 'solid' : 'regular'} fa-heart"></i> ${c.likes > 0 ? c.likes : ''} Like
                            </span>
                            <span class="c-action" onclick="toggleReplyBox(${c.id})"><i class="fa-solid fa-reply"></i> Reply</span>
                        </div>

                        ${openReplyBoxId === c.id ? `
                            <div class="reply-input-row">
                                <input type="text" id="reply-input-${c.id}" placeholder="Reply to ${c.name}..." onkeypress="if(event.key==='Enter') postReply(${c.id})">
                                <button class="comment-post-btn" onclick="postReply(${c.id})"><i class="fa-solid fa-paper-plane"></i></button>
                            </div>
                        ` : ''}

                        ${c.replies.length ? `
                            <div class="reply-list">
                                ${c.replies.map(r => `
                                    <div class="comment-item reply-item">
                                        <div class="comment-avatar small">${r.name.charAt(0)}</div>
                                        <div class="comment-body">
                                            <div class="c-name">${r.name}</div>
                                            <div class="c-text">${r.text}</div>
                                            <div class="c-actions">
                                                <span class="c-action ${r.liked ? 'liked' : ''}" onclick="toggleReplyLike(${c.id}, ${r.id})">
                                                    <i class="fa-${r.liked ? 'solid' : 'regular'} fa-heart"></i> ${r.likes > 0 ? r.likes : ''} Like
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>
                </div>
            `).join('');
        }

        function postComment() {
            const input = document.getElementById('comment-input');
            const val = input.value.trim();
            if (!val) return;
            comments.push({ id: ++commentIdSeed, name: 'You', text: val, likes: 0, liked: false, replies: [] });
            input.value = '';
            renderComments();
            updateCommentCount();
        }

        // Lets a user like any other user's comment, toggling on/off.
        function toggleCommentLike(commentId) {
            const c = comments.find(x => x.id === commentId);
            if (!c) return;
            c.liked = !c.liked;
            c.likes += c.liked ? 1 : -1;
            renderComments();
        }

        // Lets a user like a reply left on someone else's comment.
        function toggleReplyLike(commentId, replyId) {
            const c = comments.find(x => x.id === commentId);
            if (!c) return;
            const r = c.replies.find(x => x.id === replyId);
            if (!r) return;
            r.liked = !r.liked;
            r.likes += r.liked ? 1 : -1;
            renderComments();
        }

        // Opens/closes the inline reply box under a specific comment, so a user
        // can comment directly back to another user.
        function toggleReplyBox(commentId) {
            openReplyBoxId = (openReplyBoxId === commentId) ? null : commentId;
            renderComments();
            if (openReplyBoxId === commentId) {
                setTimeout(() => {
                    const el = document.getElementById(`reply-input-${commentId}`);
                    if (el) el.focus();
                }, 0);
            }
        }

        function postReply(commentId) {
            const input = document.getElementById(`reply-input-${commentId}`);
            if (!input) return;
            const val = input.value.trim();
            if (!val) return;
            const c = comments.find(x => x.id === commentId);
            if (!c) return;
            c.replies.push({ id: ++commentIdSeed, name: 'You', text: val, likes: 0, liked: false });
            openReplyBoxId = null;
            renderComments();
            updateCommentCount();
        }

        /* ===================== SHARE ===================== */
        function shareArticle() {
            const title = document.getElementById('art-title').innerText;
            if (navigator.share) {
                navigator.share({ title: title, text: `Check out this article: ${title}` }).catch(() => {});
            } else {
                showToast('Link copied to clipboard 🔗');
            }
        }

        /* ===================== TOAST ===================== */
        let toastTimer = null;
        function showToast(msg) {
            const toast = document.getElementById('toast-msg');
            toast.innerText = msg;
            toast.classList.add('show');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
        }

        /* ===================== KEY TAKEAWAYS (interactive checklist) ===================== */
        const defaultTakeaways = [
            "Understand the core steps covered in this guide",
            "Know the warning signs that mean it's time to call your vet",
            "Learn the recommended schedule to stay on track",
            "Pick up a simple habit you can start today",
            "Know what mistakes most pet parents make and how to avoid them"
        ];
        function renderTakeaways() {
            const list = document.getElementById('takeaways-list');
            list.innerHTML = defaultTakeaways.map((t, i) => `
                <div class="takeaway-item" data-index="${i}" onclick="toggleTakeaway(this)">
                    <div class="tk-check"><i class="fa-solid fa-check"></i></div>
                    <div class="tk-text">${t}</div>
                </div>
            `).join('');
            updateTakeawaysProgress();
        }
        function toggleTakeaway(el) {
            el.classList.toggle('done');
            updateTakeawaysProgress();
        }
        function updateTakeawaysProgress() {
            const items = document.querySelectorAll('.takeaway-item');
            const done = document.querySelectorAll('.takeaway-item.done').length;
            const pct = items.length ? Math.round((done / items.length) * 100) : 0;
            document.getElementById('takeaways-fill').style.width = pct + '%';
            document.getElementById('takeaways-label').innerText = `${done}/${items.length} done`;
        }

        /* ===================== EXPERT TIPS (6-card grid) ===================== */
        // Generic fallback pool, used for any article that doesn't have its own
        // hand-picked `tips` array yet.
        const expertTips = [
            { name: "Dr. Priya Shah", spec: "Veterinary Consultant", tip: "Always keep vaccination records handy, they're often needed for boarding, travel, or grooming appointments.", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100" },
            { name: "Dr. Alex Kim", spec: "Small Animal Surgeon", tip: "Small, consistent changes in appetite or energy are often the earliest sign something needs attention.", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=100" },
            { name: "Dr. Meera Nair", spec: "Canine Behaviorist", tip: "Pair every new routine with positive reinforcement, dogs learn fastest when the experience feels rewarding.", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100" },
            { name: "Dr. Sam Ortega", spec: "Veterinary Nutritionist", tip: "Introduce any dietary change gradually over 5-7 days to avoid stomach upset.", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=100" },
            { name: "Dr. Lena Ho", spec: "Emergency Vet", tip: "Keep your vet's after-hours number saved in your phone before you ever need it, not during an emergency.", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100" },
            { name: "Dr. Ravi Verma", spec: "Preventive Care Specialist", tip: "Annual checkups catch most issues long before symptoms are visible at home.", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100" }
        ];
        function renderExpertTips(item) {
            const tips = (item && item.tips) || expertTips;
            const grid = document.getElementById('expert-tips-grid');
            grid.innerHTML = tips.map(e => `
                <div class="expert-tip-card">
                    <div class="expert-tip-doc-row">
                        <img src="${e.img}" alt="${e.name}">
                        <div>
                            <div class="expert-tip-doc-name">${e.name}</div>
                            <div class="expert-tip-doc-spec">${e.spec}</div>
                        </div>
                    </div>
                    <i class="fa-solid fa-quote-left expert-tip-quote-icon"></i>
                    <div class="expert-tip-text">${e.tip}</div>
                </div>
            `).join('');
        }

        /* ===================== FAQ (accordion) ===================== */
        const defaultFaq = [
            { q: "How often should I revisit this topic?", a: "Most pet parents find it useful to review key guides like this every few months, or whenever your dog's routine or life stage changes." },
            { q: "Is this advice suitable for all breeds and ages?", a: "The general principles apply broadly, but always adjust for your dog's specific breed, age, and any existing health conditions." },
            { q: "When should I contact my vet instead of following general guidance?", a: "If you notice sudden changes in behavior, appetite, or energy, or anything that feels 'off', it's always best to check with your vet directly." },
            { q: "Can I track my progress on this?", a: "Yes! Use the Key Takeaways tab above to check off what you've learned, and visit the Progress tab from the home screen to see your overall streak." }
        ];
        function renderFaq() {
            const list = document.getElementById('faq-list');
            list.innerHTML = defaultFaq.map((f, i) => `
                <div class="faq-item" data-index="${i}">
                    <div class="faq-question" onclick="toggleFaq(this)">
                        <span>${f.q}</span>
                        <i class="fa-solid fa-chevron-down"></i>
                    </div>
                    <div class="faq-answer"><p>${f.a}</p></div>
                </div>
            `).join('');
        }
        function toggleFaq(el) {
            const item = el.parentElement;
            const wasOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));
            if (!wasOpen) item.classList.add('open');
        }
