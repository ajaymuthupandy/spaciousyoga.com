/**
 * Content from https://spaciousyoga.com/resources/
 * Links checked 12 Oct 2026. Dead or parked domains were unlinked (text kept);
 * see docs/website-audit.md for the list.
 */

export type ResourceLink = { label: string; href?: string; text: string[] };
export type ResourceTopic = {
  id: string;
  title: string;
  intro?: string;
  sections: { id?: string; title: string; body?: string[]; links?: ResourceLink[] }[];
};

export const ubudGuide: ResourceTopic = {
  id: "ubud",
  title: "Ubud information",
  intro:
    "If you are travelling to Ubud to practice yoga with me, you may find the following information helpful. Please email me requests for other information that is not listed here.",
  sections: [
    {
      id: "arrival",
      title: "Arrival in Ubud",
      body: [
        "Travellers from most countries will receive a tourist visa on arrival at the airport in Denpasar. Please check the details for your nationality.",
        "There are currently two types of tourist visa offered at the airport. Visa details are changed frequently, so please double check for current information before your arrival:",
        "1) A free 30 day tourist visa is offered – however this visa is NOT extendable. You must leave the country after 30 days.",
        "2) Another type of 30 day tourist visa is offered which costs around USD 35. This visa is extendable by another 30 days, which you can do through one of the many visa agents in Ubud. The extension costs around USD 80 if you use an agent.",
        "To get to Ubud from the airport in Denpasar, a prepaid taxi should cost you about 25 USD and the journey will take 1.5 – 2 hours, depending on traffic. Alternately, you could pre-book a taxi with one of these two reliable drivers whom I both know personally. Send either of them a friend request on Facebook, and then message to ask for pickup:",
      ],
      links: [
        { label: "Wayan Sudiastawa", href: "https://www.facebook.com/sudiastawa.iwayan", text: [] },
        { label: "Wayan Sudira", href: "https://www.facebook.com/wayan.sudira.315", text: [] },
      ],
    },
    {
      id: "orientation",
      title: "Orientation",
      body: [
        "The yoga shala is located at Gayatri. The address is #41 Jl. Monkey Forest, Gg. Beji, Ubud, Bali.",
      ],
      links: [
        { label: "Gayatri", href: "https://www.gayatri.org/", text: [] },
        { label: "See the location on Google Maps", href: "https://maps.app.goo.gl/FnUmsXqAjHCbDmJZ9", text: [] },
      ],
    },
    {
      id: "transportation",
      title: "Transportation",
      body: [
        "The heart of Ubud is very small. Our yoga shala and many nice restaurants and shops are all within walking distance. If you choose to stay in the center of town, you can get around by walking quite easily.",
        "The center of Ubud is also quite busy and bustling, so many prefer to stay a short distance outside where things are more peaceful. 1 – 2 km away you can be in a different world of rice fields and nature. If you stay outside of the center, a scooter is a popular way to get around. Scooters are available for rent from around 5 USD per day or 60 USD per month. Ask around and bargain a bit to get a good scooter and a good deal. Be sure to bring your international driver’s license and wear a helmet at all times. Good bicycles are also available to rent. There are also many taxis available to take you wherever you need to go.",
        "For scooter rental I can recommend Dharma Putra services on Jl. Jembawan, across from the post office and close to Bali Buddha restaurant.",
      ],
    },
    {
      id: "accommodation",
      title: "Accommodation",
      body: [
        "There is plenty of accommodation in Ubud to suit all styles and budgets. My first recommendation would be to stay at Gayatri, which is the home of our yoga shala: Gayatri – 41 Monkey Forest Road, Beji Lane. +62 361 979 129 / +62 811 3999 248.",
        "Gayatri is owned and operated by a long term practitioner at our yoga shala named Bagus Saputra. Bagus gives the following description of the guest house:",
        "“As we are situated on a lane off one of the main roads there are enough buildings in the way to keep the noise and pollution away and the other flanks of our property are rice fields and a patch of greenery which leads to a river valley below. Very often our guests are amazed at the total quiet and tranquillity we enjoy in the evenings despite being so close to the centre.”",
        "For longer term housing, there are many types of apartments and villas available. Many of these can be rented on a monthly basis and prices can range from as little as 400 USD per month up to thousands of dollars per month, depending on the facilities and the owner. It is advisable to browse and compare to get a good idea. Sharing a larger villa or house with friends is a good way to cut costs. If you are interested in booking one of these places in advance or just to browse what types of places are available, I suggest the following resources:",
      ],
      links: [
        { label: "Gayatri on Facebook", href: "http://www.facebook.com/GayatriBungalows", text: [] },
        {
          label: "Airbnb",
          href: "https://www.airbnb.com/s/Ubud--Indonesia",
          text: [
            "This is a wonderful service for travelers – not only for Ubud but anywhere you go in the world. The hosts advertise directly on the website and you book with them through the website. There are many listings for Ubud. You can refine your search based on budget, type of accommodation, etc. This can be more expensive than showing up and negotiating in person, but it can be worth it if you are staying for a few weeks and don’t want to spend your first days searching for a place to live.",
          ],
        },
        {
          label: "Housing options on Facebook",
          text: [
            "Several Facebook groups have longer term rentals as well as short term sublets. You browse the listings, and you can also join the group and post your dates and requirements. You’ll likely get several offers.",
          ],
        },
        { label: "Ubud Rentals", href: "https://www.facebook.com/groups/ubud.rentals/", text: [] },
        { label: "Ubud Bali Housing and Rental", href: "https://www.facebook.com/groups/1523008504577896/", text: [] },
        { label: "Ubud House and Villa for Rent", href: "https://www.facebook.com/groups/1571543596455316/", text: [] },
        { label: "Ubud Houses and Accommodation", href: "https://www.facebook.com/groups/227645507432882/", text: [] },
      ],
    },
    {
      id: "neighbourhoods",
      title: "Quieter neighbourhoods",
      body: [
        "Some of the surrounding areas that are popular and quieter than the center of Ubud are Penestanan, Nyuh Kuning (both of which are within 30 minutes walk). The roads Jl. Sri Wedari and Jl. Tirta Tawar run North from the main road in Ubud and are my personal favorite areas. These villages include Kutuh and Junjungan. A scooter or bicycle would be advisable for living in these areas.",
      ],
    },
    {
      id: "eating",
      title: "Eating",
      body: [
        "If you stay long term and rent a house with kitchen facilities you can use the markets to self-cater at home. Ubud also has many good restaurants that serve healthy food. A few of my favorites are listed below:",
      ],
      links: [
        {
          label: "The Seeds of Life Raw Food Cafe and Tonic Bar",
          href: "https://www.theseedsoflife.net/",
          text: ["The healthiest and tastiest pre-practice tonic or post-practice meal. Raw and Vegan gourmet cuisine by Ben. You won’t be disappointed!"],
        },
        { label: "Kismet", text: ["17 Jl. Goutama. Great vegetarian Asian fusion cuisine."] },
        { label: "Soma", href: "https://www.facebook.com/pages/Soma-Cafe-Ubud/112203555564061", text: ["Also on Jl. Goutama just south of the Seeds of Life. Delicious vegetarian and vegan food."] },
        { label: "Dayu’s Warung", text: ["28 Jl. Sugriwa. Healthy and clean vegetarian food. A little less expensive than some of the other places."] },
        { label: "Sari Organik", href: "http://www.tripadvisor.in/Restaurant_Review-g297701-d1422324-Reviews-Sari_Organik-Ubud_Bali.html", text: ["Beautiful and relaxing location in the rice fields, and excellent food."] },
        { label: "Atman", href: "https://www.facebook.com/AtmanKafe", text: ["38 Jl. Hanoman. Not dedicated vegetarian, but the menu is clearly labeled with numerous vegetarian, vegan, raw and gluten free options."] },
        { label: "Warung Sopa", text: ["Two locations, one on Jl. Sugriwa and one in the village of Nyuh Kuning. Vegetarian local Balinese food. Great for pure vegetarian Nasi Campur (rice and vegetable dishes similar to the Indian Thali)."] },
        { label: "Down to Earth", text: ["Pure vegetarian restaurant and health food store off Jl. Hanoman."] },
      ],
    },
  ],
};

export const otherTopics: ResourceTopic[] = [
  {
    id: "yoga",
    title: "Yoga",
    intro: "My favorite yoga schools and resource websites.",
    sections: [
      {
        title: "Yoga",
        links: [
          { label: "KPJAYI", href: "https://sharathyogacentre.com/", text: ["The Ashtanga headquarters in Mysore, India."] },
          { label: "Ashtanga Yukon Collective", href: "http://ashtangayukoncollective.com/", text: ["The Ashtanga tradition in Whitehorse, YT being carried on by my former students and assistants."] },
          { label: "Ashtanga Yoga Victoria", href: "http://ashtanga-yoga-victoria.com/", text: ["High quality Ashtanga instruction in Victoria, BC by my good friends Harmony and Jeff."] },
          { label: "Ashtanga Yoga Canada", text: ["Central resource for Ashtanga Vinyasa Yoga in Canada."] },
          { label: "Ashtanga.com", href: "http://ashtanga.com/", text: ["Worldwide resource for Ashtanga Vinyasa Yoga."] },
          { label: "AshtangaYoga.info", href: "http://ashtangayoga.info/", text: ["Another very good Ashtanga Vinyasa Yoga resource."] },
        ],
      },
    ],
  },
  {
    id: "meditation",
    title: "Meditation",
    intro: "Resources for developing a sitting practice.",
    sections: [
      {
        title: "Meditation",
        links: [{ label: "Vipassana Meditation", href: "http://dhamma.org/", text: ["Vipassana in the tradition of S.N. Goenka."] }],
      },
    ],
  },
  {
    id: "lifestyle",
    title: "Diet, lifestyle, personal transformation",
    intro: "Resources and products to aid and integrate the transformative process of yoga.",
    sections: [
      {
        title: "Diet, lifestyle, personal transformation",
        links: [
          { label: "Brendan Brazier", text: ["I highly recommend Brendan Brazier’s books and products for an authentic tried and true approach to plant based nutrition."] },
          { label: "Vega Sport", href: "http://vegasport.com/", text: ["Vega products are the cleanest burning fuel out there. Vegan and gluten free, their potent formulas are easily assimilated into the body. I find them to be extremely beneficial in the life of a serious Ashtanga practitioner and teacher. In particular I recommend the “recovery accelerator” and “performance protein” to anyone who does a 6 day per week Ashtanga practice."] },
          { label: "The Seeds of Life", href: "http://theseedsoflife.net/", text: ["Raw Food experts Sayuri and Ben provide a variety of high quality services, including a raw food cafe and tonic bar."] },
          { label: "Joel Kramer and Diana Alstad", text: ["Joel and Diana are revolutionary thinkers in every sense of the term. I feel that exposure to their ideas are absolutely essential to anyone engaged in any form of spiritual or religious practice and is not afraid to have their beliefs and worldviews challenged in a healthy and productive way. The future of a healthy humanity requires more of this kind of forward thinking. In particular, I recommend “The Guru Papers: Masks of Authoritarian Power”."] },
          { label: "Lois A. Leonhardi", href: "http://yogawithlois.com/", text: ["Lois is a wellness coach and the author of “Eat Well, Be Well – Ayurveda Cooking for Healthy Living”. She has worked successfully as a private yoga instructor and ayurveda personal chef in Los Angeles and the east coast, helping clients reach their wellness goals."] },
        ],
      },
    ],
  },
  {
    id: "gear",
    title: "Innovative and yoga-friendly gear",
    intro: "Excellent products which I personally use because they are consistent with my yoga refined discernment.",
    sections: [
      {
        title: "Gear",
        links: [
          { label: "Trav-L-Pure Water Filter", href: "http://www.generalecologycanada.com/fntp.html", text: ["For travellers to places with questionable water quality, this is the most reliable and user friendly filter I have found. I use it for all my drinking water on long trips to India."] },
          { label: "Black Diamond Backpacks", href: "https://www.blackdiamondequipment.com/", text: ["For those who use a backpack regularly – whether for shopping around town, day hikes, back country trekking or travel – the chronic tensions that build up in the body from carrying your possessions on your back can make your yoga practice much harder! Black Diamond packs have many innovative features which make them the most conducive packs available for keeping the body aligned and minimizing tension while carrying a load on your back. I recommend the “Octane” for day use and shopping and the “Mercury” series for trekking and travel (available in gender specific and different sized models). I have not tried their other packs, but I am sure most of them are great. Find the right pack for your body size and gender before purchasing. Their customer service is extremely reliable and helpful in this process."] },
        ],
      },
    ],
  },
];
