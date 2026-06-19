const satQuestions = [
  // ==================== EASY QUESTIONS (1-10) ====================
  // 1. RW (Easy) - Craft and Structure - Words in Context
  {
    id: 1,
    subject: "RW",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "The study of bioluminescence in deep-sea organisms has long captivated marine biologists. Many species emit light to attract prey or deter predators. However, because these organisms reside in extreme depths where pressure is immense and light is absent, gathering live specimens remains a formidable task. Consequently, scientists must often rely on remote-controlled submersibles to observe these creatures in their natural habitat.",
    question: "As used in the text, what does the word 'formidable' most nearly mean?",
    options: [
      "Inspiring dread or fear",
      "Extremely difficult or challenging",
      "Highly prestigious or respected",
      "Scientifically ground-breaking"
    ],
    answer: 1,
    explanation: "The passage notes that deep-sea organisms live in extreme depths with high pressure and zero light, making the collection of live specimens a 'formidable task.' In this context, 'formidable' describes a task that is exceptionally difficult or challenging due to these environmental barriers. Therefore, choice B is the correct answer."
  },
  // 2. Math (Easy) - Algebra - Linear equations in one variable
  {
    id: 2,
    subject: "Math",
    domain: "Algebra",
    skill: "Linear equations in one variable",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "",
    question: "If $3x + 7 = 22$, what is the value of $6x - 5$?",
    options: [
      "25",
      "30",
      "35",
      "44"
    ],
    answer: 0,
    explanation: "First, solve for $x$ in the equation $3x + 7 = 22$:\nSubtract 7 from both sides: $3x = 15$\nDivide by 3: $x = 5$.\nNow substitute $x = 5$ into the expression $6x - 5$:\n$6(5) - 5 = 30 - 5 = 25$.\nTherefore, the correct answer is choice A."
  },
  // 3. RW (Easy) - Expression of Ideas - Transitions
  {
    id: 3,
    subject: "RW",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "In 1920, the Nineteenth Amendment was ratified, granting American women the right to vote after decades of advocacy. _______, this milestone did not immediately guarantee voting rights for all women; systemic barriers such as poll taxes and literacy tests continued to disenfranchise women of color for decades to come.",
    question: "Which transition most logically completes the choice?",
    options: [
      "Consequently",
      "Furthermore",
      "However",
      "Specifically"
    ],
    answer: 2,
    explanation: "The first sentence describes a major milestone (the ratification of the Nineteenth Amendment granting women the right to vote). The second sentence introduces a qualification or contrast to this milestone (it did not guarantee rights for all women due to ongoing barriers). The transition 'However' logically indicates this contrast. Choices A, B, and D do not express contrast, so choice C is correct."
  },
  // 4. Math (Easy) - Algebra - Linear functions
  {
    id: 4,
    subject: "Math",
    domain: "Algebra",
    skill: "Linear functions",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "",
    question: "A technician charges a one-time service fee of $50$ dollars plus an hourly rate of $35$ dollars for repairs. Which of the following equations represents the total charge, $C$, in dollars, for a repair that takes $h$ hours?",
    options: [
      "$C = 50h + 35$",
      "$C = 35h + 50$",
      "$C = 85h$",
      "$C = (50 + 35)h$"
    ],
    answer: 1,
    explanation: "The total cost $C$ consists of a constant service fee ($50$) plus a variable component that depends on the number of hours ($35$ per hour, represented by $35h$). Combining these gives $C = 35h + 50$. Choice B is the correct representation."
  },
  // 5. RW (Easy) - Standard English Conventions - Form, Structure, and Sense
  {
    id: 5,
    subject: "RW",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "The team of researchers from the university _______ currently conducting field studies in the Amazon rainforest to catalog endangered plant species. Their goal is to publish a comprehensive conservation guide by the end of the year.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "is",
      "are",
      "were",
      "have been"
    ],
    answer: 0,
    explanation: "The subject of the sentence is 'The team of researchers', which is a singular collective noun phrase. The head noun is 'team' (singular). Therefore, it requires the singular verb 'is'. Choices B, C, and D are plural forms and thus grammatically incorrect. Choice A is the correct answer."
  },
  // 6. Math (Easy) - Advanced Math - Polynomial factors and graphs
  {
    id: 6,
    subject: "Math",
    domain: "Advanced Math",
    skill: "Polynomial factors and graphs",
    difficulty: "Easy",
    difficultyScore: 1,
    graphType: "cubic",
    passage: "",
    question: "The graph of the function $y = (x - 3)(x + 2)(x - 5)$ is plotted in the $xy$-plane (shown below). Which of the following represents all the $x$-intercepts of this graph?",
    options: [
      "$(-3, 0)$, $(2, 0)$, and $(-5, 0)$",
      "$(3, 0)$, $(-2, 0)$, and $(5, 0)$",
      "$(3, 0)$, $(2, 0)$, and $(-5, 0)$",
      "$(-3, 0)$, $(-2, 0)$, and $(-5, 0)$"
    ],
    answer: 1,
    explanation: "To find the $x$-intercepts of a function, set $y = 0$ and solve for $x$:\n$$0 = (x - 3)(x + 2)(x - 5)$$\nThis gives $x = 3$, $x = -2$, and $x = 5$.\nThe corresponding points in the $xy$-plane are $(3, 0)$, $(-2, 0)$, and $(5, 0)$. Choice B is correct."
  },
  // 7. RW (Easy) - Information and Ideas - Central Ideas and Details
  {
    id: 7,
    subject: "RW",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "Historically, honeybees have been considered the primary pollinators of domestic crops. However, a recent agricultural study highlights that wild insect species—including bumblebees, hoverflies, and solitary bees—play an equally critical, and sometimes superior, role in crop fertilization. The researchers monitored dozens of farms across different regions and found that fields frequented by a diverse population of wild insects had significantly higher fruit-set rates than those relying solely on managed honeybee hives.",
    question: "Which choice best states the main idea of the text?",
    options: [
      "Managed honeybee hives are becoming less effective due to environmental changes.",
      "Wild insect species are essential contributors to crop pollination, rivaling or exceeding honeybees in efficiency.",
      "Agricultural yields depend entirely on the presence of wild hoverflies and bumblebees.",
      "Farmers should transition away from managed honeybees to focus solely on attracting wild insects."
    ],
    answer: 1,
    explanation: "The passage notes that while honeybees have historically been seen as the primary pollinators, wild insect species play an equally critical, and sometimes superior, role. It cites evidence that diverse wild insect populations yield higher crop output than managed hives alone. Choice B accurately captures this central idea. Choices A and D make claims not supported by the text, and C is too extreme ('depend entirely')."
  },
  // 8. Math (Easy) - Problem Solving and Data Analysis - Percentages
  {
    id: 8,
    subject: "Math",
    domain: "Problem Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "",
    question: "A store originally priced a jacket at $80$ dollars. During a holiday sale, the price was reduced by $25\%$. A week later, the manager applied an additional $10\%$ discount to the sale price. What was the final price of the jacket?",
    options: [
      "$52$ dollars",
      "$54$ dollars",
      "$56$ dollars",
      "$60$ dollars"
    ],
    answer: 1,
    explanation: "First, apply the $25\%$ discount to the original price of $80$ dollars:\n$$\\text{Discount} = 0.25 \\times 80 = 20$$\n$$\\text{Reduced price} = 80 - 20 = 60 \\text{ dollars}.$$\nNext, apply the $10\%$ discount to the sale price of $60$ dollars:\n$$\\text{Discount} = 0.10 \\times 60 = 6$$\n$$\\text{Final price} = 60 - 6 = 54 \\text{ dollars}.$$\nTherefore, the correct answer is choice B."
  },
  // 9. RW (Easy) - Expression of Ideas - Rhetorical Synthesis
  {
    id: 9,
    subject: "RW",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "While researching a topic, a student has taken the following notes:\n- Maya Angelou was an American memoirist, poet, and civil rights activist.\n- In 1969, she published her landmark autobiography, 'I Know Why the Caged Bird Sings'.\n- The book was the first non-fiction bestseller by an African American woman.\n- It recounts her early life, focusing on themes of identity, racism, and literacy.",
    question: "The student wants to highlight Maya Angelou's achievement with her 1969 autobiography. Which choice most effectively uses information from the given notes to accomplish this goal?",
    options: [
      "Maya Angelou wrote the landmark autobiography 'I Know Why the Caged Bird Sings' in 1969, which tells the story of her childhood.",
      "Recounting her early life, Maya Angelou's landmark 1969 autobiography, 'I Know Why the Caged Bird Sings', became the first non-fiction bestseller by an African American woman.",
      "As an American memoirist and poet, Maya Angelou focused her writing on themes of identity, racism, and literacy.",
      "'I Know Why the Caged Bird Sings' is a famous non-fiction book that was published in 1969 by Maya Angelou."
    ],
    answer: 1,
    explanation: "To highlight her achievement with the autobiography, the sentence must combine the publication of 'I Know Why the Caged Bird Sings' with its status as the first non-fiction bestseller by an African American woman. Choice B does this effectively. The other choices describe the book or her career but miss the specific bestseller milestone achievement."
  },
  // 10. Math (Easy) - Problem Solving and Data Analysis - Ratios, rates, proportional relationships, and units
  {
    id: 10,
    subject: "Math",
    domain: "Problem Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "Easy",
    difficultyScore: 1,
    passage: "",
    question: "A printing press can produce $120$ flyers every $3$ minutes. At this rate, how many flyers can the press produce in $15$ minutes?",
    options: [
      "450",
      "600",
      "750",
      "900"
    ],
    answer: 1,
    explanation: "Find the rate per minute: $120 \\text{ flyers} / 3 \\text{ minutes} = 40 \\text{ flyers per minute}$.\nIn $15$ minutes, the press can produce: $15 \\text{ minutes} \\times 40 \\text{ flyers/minute} = 600 \\text{ flyers}$.\nAlternatively, since $15$ is $5$ times $3$, the output is $5$ times $120$: $5 \\times 120 = 600$. Choice B is correct."
  },

  // ==================== MEDIUM QUESTIONS (11-20) ====================
  // 11. RW (Medium) - Craft and Structure - Text Structure and Purpose
  {
    id: 11,
    subject: "RW",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "The primary challenge in geothermal energy extraction is not finding heat, but rather transporting it to the surface. Deep underground, rocks contain immense thermal energy, but their low permeability prevents water from circulating and absorbing this heat. Enhanced Geothermal Systems (EGS) resolve this by injecting high-pressure fluids to crack open subterranean pathways, thereby forming an artificial reservoir. Water can then circulate freely, heating up before being pumped back up to generate electricity. EGS could unlock vast, clean power reserves globally, though the technique's high start-up costs and potential to induce minor seismic activity remain serious points of debate.",
    question: "Which choice best describes the function of the final sentence ('EGS could... debate') in the text as a whole?",
    options: [
      "It proposes a mathematical model to calculate the exact efficiency of Enhanced Geothermal Systems.",
      "It acknowledges the revolutionary promise of the technology while introducing critical caveats regarding its implementation.",
      "It refutes the primary argument of geothermal energy skeptics by demonstrating the low costs of EGS installation.",
      "It outlines a set of environmental regulations that must be met before drilling operations can commence."
    ],
    answer: 1,
    explanation: "The final sentence states that EGS 'could unlock vast, clean power reserves globally' (its promise), but adds that 'high start-up costs and potential to induce minor seismic activity remain serious points of debate' (caveats). Choice B accurately identifies this dual function of highlighting benefits while presenting complications. Choice C is incorrect because the text says costs are high, not low."
  },
  // 12. Math (Medium) - Algebra - Systems of two linear equations in two variables
  {
    id: 12,
    subject: "Math",
    domain: "Algebra",
    skill: "Systems of two linear equations in two variables",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "",
    question: "Consider the system of linear equations:\n$$\\begin{aligned} 3x - 2y &= 8 \\\\ ax + 4y &= -5 \\end{aligned}$$\nFor which value of the constant $a$ does the system have no solution?",
    options: [
      "-6",
      "-3",
      "3",
      "6"
    ],
    answer: 0,
    explanation: "A system of two linear equations has no solution if the lines are parallel but not identical. This occurs when their slopes are equal but their y-intercepts are different.\nWrite both equations in slope-intercept form ($y = mx + b$):\n1) $3x - 2y = 8 \\Rightarrow 2y = 3x - 8 \\Rightarrow y = \\frac{3}{2}x - 4$. Slope is $\\frac{3}{2}$.\n2) $ax + 4y = -5 \\Rightarrow 4y = -ax - 5 \\Rightarrow y = -\\frac{a}{4}x - \\frac{5}{4}$. Slope is $-\\frac{a}{4}$.\nEquate the slopes:\n$$\\frac{3}{2} = -\\frac{a}{4}$$\nMultiply both sides by 4:\n$$6 = -a \\Rightarrow a = -6.$$\nFor $a = -6$, the slopes are equal ($\\frac{3}{2}$) and the y-intercepts are different ($-4$ and $-\\frac{5}{4}$), so the system has no solution. Choice A is correct."
  },
  // 13. RW (Medium) - Standard English Conventions - Boundaries
  {
    id: 13,
    subject: "RW",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "A team of neuroscientists recently mapped the neural pathways involved in canine cognitive _______ the study revealed that dogs process vocabulary in the left hemisphere and intonation in the right.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "processing, indeed,",
      "processing; indeed,",
      "processing; indeed",
      "processing indeed"
    ],
    answer: 1,
    explanation: "The passage consists of two independent clauses: 'A team of neuroscientists recently mapped the neural pathways involved in canine cognitive processing' and 'the study revealed that...'. They must be separated by a semicolon. The conjunctive adverb 'indeed' is used here as a transition, which is set off by a comma. Therefore, 'processing; indeed,' (Choice B) is the correct standard construction."
  },
  // 14. Math (Medium) - Advanced Math - Quadratic and exponential equations (INTERPRETATION OF QUADRATIC EQUATIONS)
  {
    id: 14,
    subject: "Math",
    domain: "Advanced Math",
    skill: "Quadratic and exponential equations",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "",
    question: "A company models its daily profit, $P(x)$, in dollars, using the quadratic equation:\n$$P(x) = -2(x - 15)^2 + 800$$\nwhere $x$ represents the number of product units sold. Which of the following is the best interpretation of the vertex of the graph of $y = P(x)$ in the $xy$-plane?",
    options: [
      "The company achieves a maximum daily profit of $800 dollars when they sell 15 units.",
      "The company incurs a minimum operating cost of $15 dollars when they sell 800 units.",
      "The daily profit increases by $15 dollars for every 800 units sold.",
      "The company breaks even when they sell exactly 15 units."
    ],
    answer: 0,
    explanation: "The quadratic profit equation $P(x) = -2(x - 15)^2 + 800$ is written in vertex form, $y = a(x - h)^2 + k$, where the vertex of the parabola is $(h, k) = (15, 800)$. Since the coefficient $a = -2$ is negative, the parabola opens downwards, which means the vertex is the absolute maximum point of the function. In this context, $x = 15$ represents the units sold, and $P(x) = 800$ represents the maximum profit in dollars. Hence, the vertex represents a maximum daily profit of $800 dollars achieved when 15 units are sold. Choice A is correct."
  },
  // 15. RW (Medium) - Information and Ideas - Command of Evidence (Textual)
  {
    id: 15,
    subject: "RW",
    domain: "Information and Ideas",
    skill: "Command of Evidence (Textual)",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "In the early 20th century, art critic Roger Fry championed Post-Impressionism, arguing that artists should prioritize expressing their inner emotional experiences rather than realistically depicting the external world. Fry asserted that color and form could convey feeling independently of any recognizable subject matter. A student claims that Fry's theories directly inspired the abstract expressionist movements that emerged decades later.",
    question: "Which quotation from a historical review of abstract art would most directly support the student's claim?",
    options: [
      "\"Fry's articles were read widely by European landscape painters who sought to refine their traditional oil techniques.\"",
      "\"Decades after Fry's lectures, painters like Mark Rothko and Jackson Pollock emphasized that form and color alone, decoupled from representation, were the ultimate vehicles of emotion.\"",
      "\"While Fry preferred French artists such as Paul Cézanne, American abstract artists drew their primary inspiration from indigenous textiles and folk art.\"",
      "\"Fry himself was skeptical of absolute abstraction, believing that art should maintain at least a tenuous thread of connection to physical reality.\""
    ],
    answer: 1,
    explanation: "The student claims that Fry's theories (that color and form can convey feeling independently of subject matter) directly inspired abstract expressionist movements decades later. Choice B directly supports this by linking Fry's lectures to later abstract expressionist painters (Rothko, Pollock) who implemented those exact concepts (form and color decoupled from representation as vehicles of emotion). Choices A, C, and D do not support the claim or actually counter it."
  },
  // 16. Math (Medium) - Geometry and Trigonometry - Right triangles and trigonometry
  {
    id: 16,
    subject: "Math",
    domain: "Geometry and Trigonometry",
    skill: "Right triangles and trigonometry",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "",
    question: "In right triangle $ABC$, the measure of angle $B$ is $90^\\circ$, and the length of side $AC$ (the hypotenuse) is $13$. If the length of side $BC$ is $12$, what is the value of $\\cos(A)$?",
    options: [
      "5/13",
      "5/12",
      "12/13",
      "13/5"
    ],
    answer: 0,
    explanation: "In a right triangle, use the Pythagorean theorem to find the length of the third side, $AB$:\n$$AB^2 + BC^2 = AC^2$$\n$$AB^2 + 12^2 = 13^2$$\n$$AB^2 + 144 = 169$$\n$$AB^2 = 25 \\Rightarrow AB = 5.$$\nFor angle $A$, the adjacent side is $AB$ and the hypotenuse is $AC$.\nTherefore, $\\cos(A) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\frac{AB}{AC} = \\frac{5}{13}$. Choice A is correct."
  },
  // 17. RW (Medium) - Craft and Structure - Cross-Text Connections
  {
    id: 17,
    subject: "RW",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "Text 1\nMany cities are installing smart LED streetlighting networks to cut energy consumption and carbon emissions. Proponents argue these systems are highly efficient, automatically dimming when streets are empty and alerting technicians of malfunctions in real time, saving taxpayers millions of dollars.\n\nText 2\nAstronomer Dr. Elena Vance cautions that the headlong rush to install smart LED streetlights is causing unintended ecological harm. Vance points out that the broad-spectrum white light emitted by standard LEDs contains high levels of blue light. This blue light scatters easily in the atmosphere, creating severe skyglow that disrupts migratory birds and nocturnal insects, even when dimmed during off-peak hours.",
    question: "Based on the texts, how would Dr. Vance (Text 2) most likely respond to the proponents of smart LED streetlights (Text 1)?",
    options: [
      "By asserting that the economic savings are vastly overstated because LED systems require frequent, expensive maintenance.",
      "By arguing that the environmental benefits of reduced carbon emissions are completely negated by the energy consumed by sensor networks.",
      "By pointing out that the light-wavelength profile of these streetlights poses ecological risks that are not resolved simply by automatic dimming.",
      "By suggesting that traditional high-pressure sodium bulbs are more energy-efficient than smart LED streetlights."
    ],
    answer: 2,
    explanation: "Proponents in Text 1 argue that smart LEDs are efficient and environmentally friendly, noting they dim when streets are empty. Dr. Vance in Text 2 cautions that standard LEDs contain high blue-light levels that scatter easily and disrupt wildlife, 'even when dimmed during off-peak hours.' Choice C correctly states her response: the light-wavelength profile (blue light) poses ecological risks that dimming does not resolve. Choice A is wrong because she focuses on ecology, not maintenance costs. Choice B is unsupported, and D contradicts the premise that LEDs are energy-saving."
  },
  // 18. Math (Medium) - Problem Solving and Data Analysis - One-variable data: distributions and measures of center and spread
  {
    id: 18,
    subject: "Math",
    domain: "Problem Solving and Data Analysis",
    skill: "One-variable data: distributions and measures of center and spread",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "",
    question: "A researcher gathered data on the ages of participants in two different fitness classes. Class A has a mean age of $28$ years and a standard deviation of $2.1$ years. Class B has a mean age of $31$ years and a standard deviation of $5.4$ years. Which of the following statements must be true based on this information?",
    options: [
      "The oldest participant is in Class B.",
      "The median age of Class B is greater than the median age of Class A.",
      "The ages of participants in Class B are more spread out around the mean than the ages of participants in Class A.",
      "Every participant in Class B is older than every participant in Class A."
    ],
    answer: 2,
    explanation: "Standard deviation is a measure of the spread or variability of a data set. A larger standard deviation means the data values are more spread out around the mean. Since Class B has a standard deviation of $5.4$ years, which is larger than Class A's $2.1$ years, the ages in Class B are more spread out than in Class A. Choice C must be true. Mean/SD do not tell us the exact minimum, maximum, or median values (ruling out A, B, and D)."
  },
  // 19. RW (Medium) - Expression of Ideas - Transitions
  {
    id: 19,
    subject: "RW",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "Medium",
    difficultyScore: 2,
    passage: "During the Devonian period, plants developed root systems that dramatically altered Earth's surface chemistry. These roots fractured bedrock and accelerated mineral weathering, which washed nutrients into prehistoric oceans. _______, massive algal blooms erupted, consuming dissolved oxygen and triggering a marine mass extinction that decimated ancient reef ecosystems.",
    question: "Which transition most logically completes the choice?",
    options: [
      "As a result",
      "In contrast",
      "For instance",
      "Nonetheless"
    ],
    answer: 0,
    explanation: "The first two sentences explain a cause (roots fractured bedrock, washing nutrients into oceans). The third sentence describes the consequence of this nutrient wash (massive algal blooms that depleted oxygen and caused extinction). The transition 'As a result' correctly establishes this cause-and-effect relationship. Choices B and D imply contrast, and C implies illustration, which do not fit the direct consequence shown here."
  },
  // 20. Math (Medium) - Advanced Math - Equations of circles
  {
    id: 20,
    subject: "Math",
    domain: "Advanced Math",
    skill: "Equations of circles",
    difficulty: "Medium",
    difficultyScore: 2,
    graphType: "circle",
    passage: "",
    question: "In the $xy$-plane, the graph of the equation $x^2 + y^2 - 8x + 10y + 5 = 0$ is a circle (shown below). What is the radius of the circle?",
    options: [
      "6",
      "12",
      "31",
      "36"
    ],
    answer: 0,
    explanation: "Convert the equation of the circle to standard form, $(x - h)^2 + (y - k)^2 = r^2$, by completing the square for both variables:\n$$x^2 - 8x + y^2 + 10y = -5$$\nComplete the square for $x$: add $(\\frac{8}{2})^2 = 16$ to both sides.\nComplete the square for $y$: add $(\\frac{10}{2})^2 = 25$ to both sides.\n$$(x^2 - 8x + 16) + (y^2 + 10y + 25) = -5 + 16 + 25$$\n$$(x - 4)^2 + (y + 5)^2 = 36$$\nThe right side of the equation represents $r^2$, so $r^2 = 36$.\nTaking the square root gives the radius $r = 6$. Choice A is correct."
  },

  // ==================== HARD QUESTIONS (21-30) ====================
  // 21. RW (Hard) - Information and Ideas - Inferences
  {
    id: 21,
    subject: "RW",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "In cognitive psychology, the 'dual-process' theory posits that human thinking is governed by two systems: System 1, which is fast, instinctive, and emotional; and System 2, which is slow, deliberate, and logical. Studies show that when individuals are placed under heavy cognitive load, such as memorizing a complex sequence of digits, they struggle to perform tasks requiring System 2 thinking. Conversely, their performance on System 1 tasks remains virtually unaffected. This asymmetry suggests that System 2 operations require active utilization of a finite pool of working memory resources, whereas System 1 operates largely independently of these resources. Therefore, if a person is asked to make a logical decision while simultaneously distracted by a difficult auditory monitoring task, they will likely _______",
    question: "Which choice most logically completes the inference?",
    options: [
      "rely primarily on System 2 to override their initial intuitive impulses.",
      "default to a System 1 heuristic, resulting in a decision that is less logically optimized.",
      "exhibit improved accuracy in their logical decision-making due to high arousal.",
      "experience a complete shutdown of both System 1 and System 2 operations."
    ],
    answer: 1,
    explanation: "The passage establishes that System 2 is logical but suffers under high cognitive load because it relies on finite working memory. System 1 is fast and instinctive and unaffected by load. If a person makes a logical decision (System 2 task) while distracted by a difficult auditory task (inducing cognitive load), their System 2 capabilities will be impaired. As a result, they will default to System 1 heuristics, making the decision less logically optimized. Choice B is the logical continuation. A is incorrect because System 2 is impaired. C contradicts the text, and D is too extreme."
  },
  // 22. Math (Hard) - Algebra - Linear inequalities in one or two variables
  {
    id: 22,
    subject: "Math",
    domain: "Algebra",
    skill: "Linear inequalities in one or two variables",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "",
    question: "A company manufactures $x$ units of Product A and $y$ units of Product B. The production constraints are represented by the system of inequalities:\n$$\\begin{aligned} 2x + 3y &\\le 180 \\\\ 4x + y &\\le 160 \\\\ x &\\ge 0, y \\ge 0 \\end{aligned}$$\nWhat is the maximum possible profit the company can achieve if the profit is $15$ dollars per unit of Product A and $20$ dollars per unit of Product B?",
    options: [
      "$1,100$",
      "$1,200$",
      "$1,250$",
      "$1,350$"
    ],
    answer: 2,
    explanation: "This is a linear programming problem. The objective function to maximize is Profit $P = 15x + 20y$.\nThe feasible region is bounded by the vertices (corner points) of the system of inequalities.\nFind the vertices by solving the boundaries:\n1) Intersection with axes:\n   - $x=0, y=0 \\Rightarrow P = 0$\n   - For $2x + 3y = 180$, if $x=0 \\Rightarrow y=60$. Vertex is $(0, 60)$.\n     $$P = 15(0) + 20(60) = 1,200 \\text{ dollars}.$$\n   - For $4x + y = 160$, if $y=0 \\Rightarrow x=40$. Vertex is $(40, 0)$.\n     $$P = 15(40) + 20(0) = 600 \\text{ dollars}.$$\n2) Intersection of the two constraint lines:\n   Solve the system:\n   $$y = 160 - 4x$$\n   Substitute into first equation:\n   $$2x + 3(160 - 4x) = 180$$\n   $$2x + 480 - 12x = 180$$\n   $$-10x = -300 \\Rightarrow x = 30.$$\n   Find $y$: $y = 160 - 4(30) = 40$. Vertex is $(30, 40)$.\n   Calculate profit at $(30, 40)$:\n   $$P = 15(30) + 20(40) = 450 + 800 = 1,250 \\text{ dollars}.$$\nComparing all values ($0$, $600$, $1,200$, $1,250$), the maximum profit is $1,250$ dollars at vertex $(30, 40)$. Choice C is correct."
  },
  // 23. RW (Hard) - Craft and Structure - Words in Context
  {
    id: 23,
    subject: "RW",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "The expansion of the Roman Empire was not merely a product of martial prowess; it also relied heavily on the strategic _______ of local elites. By integrating conquered leaders into the imperial administrative apparatus and offering them Roman citizenship, Rome successfully aligned the interests of the periphery with those of the capital, minimizing the frequency of provincial rebellions.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English and context?",
    options: [
      "coercion",
      "co-optation",
      "subversion",
      "abdication"
    ],
    answer: 1,
    explanation: "The passage describes how Rome integrated conquered leaders into the administration and offered them citizenship to align interests and prevent rebellions. This process of absorbing or neutralising potential opposition by incorporating them is known as 'co-optation'. Choice B fits this meaning perfectly. 'Coercion' (force) contradicts the focus on peaceful integration. 'Subversion' (undermining) and 'abdication' (giving up power) are contextually inappropriate."
  },
  // 24. Math (Hard) - Advanced Math - Radical and rational equations
  {
    id: 24,
    subject: "Math",
    domain: "Advanced Math",
    skill: "Radical and rational equations",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "",
    question: "Solve the radical equation for $x$:\n$$\\sqrt{2x + 15} - x = 6$$\nWhat is the sum of all real solutions to this equation?",
    options: [
      "-7",
      "-3",
      "-10",
      "The equation has no real solutions."
    ],
    answer: 1,
    explanation: "Isolate the radical:\n$$\\sqrt{2x + 15} = x + 6$$\nSquare both sides:\n$$2x + 15 = (x + 6)^2$$\n$$2x + 15 = x^2 + 12x + 36$$\nRearrange into standard quadratic form:\n$$x^2 + 10x + 21 = 0$$\nFactor the quadratic:\n$$(x + 7)(x + 3) = 0$$\nSo potential solutions are $x = -7$ and $x = -3$.\nCheck for extraneous solutions by plugging them back into the original equation:\nFor $x = -7$:\n$$\\sqrt{2(-7) + 15} - (-7) = \\sqrt{-14 + 15} + 7 = \\sqrt{1} + 7 = 8 \\neq 6$$\nSo $x = -7$ is an extraneous solution.\nFor $x = -3$:\n$$\\sqrt{2(-3) + 15} - (-3) = \\sqrt{-6 + 15} + 3 = \\sqrt{9} + 3 = 3 + 3 = 6$$\nThis is a valid solution.\nThe only real solution is $x = -3$. The sum of all real solutions is $-3$. Choice B is correct."
  },
  // 25. RW (Hard) - Standard English Conventions - Form, Structure, and Sense
  {
    id: 25,
    subject: "RW",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "Widely regarded as a masterpiece of high modernist literature, Virginia Woolf's novel *To the Lighthouse* employs a stream-of-consciousness narrative style that shifts focus fluidly between characters. Rather than following a linear plot, the novel is structured around the passage of time and the subjective perception of _______ experiences.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "characters' sensory",
      "characters sensory",
      "character's sensory",
      "characters' sensory,"
    ],
    answer: 0,
    explanation: "The sentence refers to the experiences of multiple characters in the novel. To show plural possessive, the apostrophe must go after the 's' in characters: 'characters''. The adjective 'sensory' modifies 'experiences', so it requires no possessive punctuation or trailing comma. Therefore, 'characters' sensory' (Choice A) is correct. Choice C is singular possessive, and Choice B lacks the possessive apostrophe entirely."
  },
  // 26. Math (Hard) - Geometry and Trigonometry - Circles
  {
    id: 26,
    subject: "Math",
    domain: "Geometry and Trigonometry",
    skill: "Circles",
    difficulty: "Hard",
    difficultyScore: 3,
    graphType: "circle-line",
    passage: "",
    question: "A circle in the $xy$-plane is represented by the equation $(x - 3)^2 + (y + 4)^2 = 25$ (shown below). Line $L$ passes through the center of the circle and has a slope of $3/4$. At which of the following points does Line $L$ intersect the circle?",
    options: [
      "$(7, -1)$ and $(-1, -7)$",
      "$(6, 0)$ and $(0, -8)$",
      "$(8, 0)$ and $(-2, -8)$",
      "$(7, 0)$ and $(-1, -8)$"
    ],
    answer: 0,
    explanation: "The center of the circle is $(3, -4)$ and its radius is $5$.\nLine $L$ has slope $m = 3/4$ and passes through the center $(3, -4)$.\nThe equation of Line $L$ is:\n$$y - (-4) = \\frac{3}{4}(x - 3) \\Rightarrow y + 4 = \\frac{3}{4}(x - 3)$$\nTo find the intersection points, substitute $(y + 4) = \\frac{3}{4}(x - 3)$ into the circle's equation:\n$$(x - 3)^2 + \\left[\\frac{3}{4}(x - 3)\\right]^2 = 25$$\n$$(x - 3)^2 + \\frac{9}{16}(x - 3)^2 = 25$$\n$$\\frac{25}{16}(x - 3)^2 = 25$$\nMultiply both sides by $\\frac{16}{25}$:\n$$(x - 3)^2 = 16$$\nTaking square roots: $x - 3 = 4$ or $x - 3 = -4$.\nCase 1: $x - 3 = 4 \\Rightarrow x = 7$.\n        Substitute to find $y$: $y + 4 = \\frac{3}{4}(4) = 3 \\Rightarrow y = -1$. Point is $(7, -1)$.\nCase 2: $x - 3 = -4 \\Rightarrow x = -1$.\n        Substitute to find $y$: $y + 4 = \\frac{3}{4}(-4) = -3 \\Rightarrow y = -7$. Point is $(-1, -7)$.\nThus, the intersection points are $(7, -1)$ and $(-1, -7)$. Choice A is correct."
  },
  // 27. RW (Hard) - Information and Ideas - Command of Evidence (Quantitative)
  {
    id: 27,
    subject: "RW",
    domain: "Information and Ideas",
    skill: "Command of Evidence (Quantitative)",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "To evaluate how light intensity affects photosynthetic rates in different aquatic plants, marine botanists measured the oxygen production rate (in micromoles per square meter per second) of two species, *Elodea canadensis* and *Vallisneria americana*, across varying levels of photosynthetically active radiation (PAR). The researchers hypothesized that *Elodea canadensis* would show a higher maximum photosynthetic rate and saturate at a higher PAR than *Vallisneria americana*.<br><br><strong>Photosynthetic Activity Data</strong><table class=\"sat-table\"><thead><tr><th>PAR Level (μmol/m²/s)</th><th><em>Elodea</em> O₂ Rate (μmol/m²/s)</th><th><em>Vallisneria</em> O₂ Rate (μmol/m²/s)</th></tr></thead><tbody><tr><td>0 (Dark)</td><td>-0.5</td><td>-0.3</td></tr><tr><td>100 (Low)</td><td>2.1</td><td>1.8</td></tr><tr><td>300 (Medium)</td><td>5.8</td><td>4.2</td></tr><tr><td>600 (High)</td><td>8.5</td><td>5.1</td></tr><tr><td>1000 (Saturated)</td><td>9.8</td><td>5.2</td></tr></tbody></table>",
    question: "Which statement best summarizes how the data in the table support or refute the researchers' hypothesis?",
    options: [
      "The data refute the hypothesis because *Elodea* had a lower oxygen rate in dark conditions, suggesting it is less efficient under stress.",
      "The data support the hypothesis because *Elodea* reaches a higher oxygen rate at PAR 1000 (9.8) compared to *Vallisneria* (5.2), and its rate continues to rise significantly from PAR 600 to 1000 while *Vallisneria* saturates around PAR 600.",
      "The data refute the hypothesis because both species achieved their maximum photosynthetic rates at PAR 300, above which no further oxygen was produced.",
      "The data support the hypothesis because *Vallisneria* had higher overall oxygen output at low light intensities, showing it is better adapted to deep waters."
    ],
    answer: 1,
    explanation: "The researchers hypothesized that *Elodea* would have a higher maximum photosynthetic rate and saturate at a higher PAR. According to the table, at the highest light level (1000 PAR), *Elodea* reached an O2 rate of 9.8, while *Vallisneria* was at 5.2 (supporting higher max rate). Additionally, *Vallisneria* barely increased from PAR 600 (5.1) to PAR 1000 (5.2), indicating saturation around 600 PAR, whereas *Elodea* grew from 8.5 to 9.8 (indicating it saturates at a higher light level). Choice B perfectly matches this explanation. Choices A, C, and D misrepresent the data table."
  },
  // 28. Math (Hard) - Problem Solving and Data Analysis - Two-variable data: models and scatterplots
  {
    id: 28,
    subject: "Math",
    domain: "Problem Solving and Data Analysis",
    skill: "Two-variable data: models and scatterplots",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "",
    question: "The scatterplot of a data set in the $xy$-plane shows a negative exponential decay relationship between the independent variable $x$ and dependent variable $y$. If the $y$-intercept of the relationship is $150$ and the value of $y$ decreases by $12\\%$ for every increase of $1$ in the value of $x$, which of the following equations best models this relationship?",
    options: [
      "$y = 150(0.88)^x$",
      "$y = 150(0.12)^x$",
      "$y = 150 - 12x$",
      "$y = 150(1.12)^x$"
    ],
    answer: 0,
    explanation: "An exponential decay relationship is modeled by the equation $y = a(b)^x$, where $a$ is the initial value ($y$-intercept) and $b$ is the decay factor.\nHere, the $y$-intercept is $a = 150$.\nThe value of $y$ decreases by $12\\%$ for each unit increase in $x$. This means the remaining percentage is $100\\% - 12\\% = 88\\%$ of the previous value, so the decay factor is $b = 0.88$.\nSubstituting these values gives: $y = 150(0.88)^x$.\nChoice A is correct. Choice B represents an $88\\%$ decrease. Choice C is a linear model. Choice D represents a $12\\%$ increase."
  },
  // 29. RW (Hard) - Standard English Conventions - Boundaries
  {
    id: 29,
    subject: "RW",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "Although many people assume that the spices used in traditional cuisine are chosen solely for their _______ scientists have demonstrated that these ingredients possess significant antimicrobial properties that help preserve food in hot climates.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "flavor, but",
      "flavor;",
      "flavor,",
      "flavor"
    ],
    answer: 2,
    explanation: "The sentence starts with the dependent clause 'Although many people assume that the spices used in traditional cuisine are chosen solely for their flavor'. To join this dependent clause to the main independent clause ('scientists have demonstrated that...'), we need a comma at the boundary. No coordinating conjunction like 'but' is needed because 'Although' already establishes the concession. Choice C ('flavor,') is correct. Choice B ('flavor;') is incorrect because a semicolon separates two independent clauses. Choice D lacks a boundary punctuation."
  },
  // 30. Math (Hard) - Problem Solving and Data Analysis - Probability and conditional probability
  {
    id: 30,
    subject: "Math",
    domain: "Problem Solving and Data Analysis",
    skill: "Probability and conditional probability",
    difficulty: "Hard",
    difficultyScore: 3,
    passage: "",
    question: "A clinic tested $200$ patients for a specific medical condition. The results are summarized in the table below:<br><br><table class=\"sat-table\"><thead><tr><th></th><th>Has Condition</th><th>Does Not Have Condition</th><th>Total</th></tr></thead><tbody><tr><th>Tested Positive</th><td>36</td><td>8</td><td>44</td></tr><tr><th>Tested Negative</th><td>4</td><td>152</td><td>156</td></tr><tr><th>Total</th><td>40</td><td>160</td><td>200</td></tr></tbody></table><br>If a patient who tested positive is selected at random, what is the probability that they actually have the condition?",
    options: [
      "9/50 (18%)",
      "9/11 (approx. 81.8%)",
      "9/10 (90%)",
      "36/156 (approx. 23.1%)"
    ],
    answer: 1,
    explanation: "This is a conditional probability problem. We want to find $P(\\text{Has Condition} \\mid \\text{Tested Positive})$.\nThe sample space is restricted to patients who tested positive (Total = $44$).\nOf these $44$ patients, the number who actually have the condition is $36$.\nTherefore, the probability is:\n$$\\frac{36}{44} = \\frac{9}{11}$$\nIn percentage, this is approximately $81.8\\%$. Choice B is correct."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { satQuestions };
}
