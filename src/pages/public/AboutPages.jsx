import React from 'react';
import { Home } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';

function InstitutionTemplate({
  bannerTitle,
  heading,
  body,
  admissionText,
  image = '/img/IMG_6381.JPG',
}) {
  return (
    <div>
      <PageHeader title={bannerTitle} breadcrumb="Origin" />
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center mb-14">
            <div className="lg:col-span-6 h-[360px] sm:h-[460px] rounded-lg overflow-hidden shadow-lg">
              <img src={image} alt={heading} className="w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-6 lg:-ml-14 mt-6 lg:mt-0 relative z-10">
              <div className="bg-white p-8 sm:p-10 rounded-lg shadow-xl">
                <h6 className="text-primary text-xs font-semibold uppercase tracking-[5px] mb-2">
                  About Us
                </h6>
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">
                  {heading}
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify">
                  {body}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-6">
            <div className="w-20 h-20 bg-primary text-white rounded-lg flex items-center justify-center shrink-0">
              <Home className="w-9 h-9" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-charcoal mb-2">Admission</h4>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {admissionText}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  return (
    <InstitutionTemplate
      bannerTitle="Christ Villa Poor Home"
      heading="Christ Villa Poor Home (For the aged 1947)"
      body="In 1947, we began with 10 old people. Till now we have given shelter for more than 1500 people. The consumeristic culture and modernized life situations force the new generation to throw away the old parents. The abandoned old ones are not left astray as they are drawn into Christ Villa Poor Home. Government grant is given to us for it is recognized by the govt. officials. The maximum number of the inmates is limited to one hundred. There are animators from Rev. Sisters to look after the aged men and women. With the help of other ministerial staff, we conduct meditation, counselling classes, recreation programmes, and exercises for the inmates. The healthy ones among the aged men cooperate in flower-plant nursery, poultry farms of pig and rabbit etc. The aged women help in kitchen duties, gardening, cleaning etc. Every month second Sunday the older men gather together in the presence of the director and perform cultural activities. Likewise the aged women gather together on third Sunday. After these cultural programs, open discussions are made for the fruitful functioning of the house and decisions are made."
      admissionText={`Disregarding caste and creed discriminations, we welcome all aged citizens above 55. We need:\n1). Medical certificate from an approved medical practitioner.\n2). Letter of introduction from panchayath member / parish priest.`}
    />
  );
}

export function MammaPage() {
  return (
    <InstitutionTemplate
      bannerTitle="Mamma Margaret Home"
      heading="Mamma Margaret Home (For the ladies 1955)"
      body="The ladies between the age 21 and 55 are given admission. They involve themselves in the household activities like cultivation, poultry, vegetable gardening as far as their capacity allows them. When they are at the age of marriage, the director and Rev. Sisters entrust them to suitable life partners and bless their marriage. 49 girls have entered into married life so far. We are happy to know that all these couples lead peaceful family lives. We are given government recognition and now we can admit 25 ladies at a time in the homes. Every month on the Third Sunday they gather together in the presence of the director and perform cultural activities."
      admissionText="We give admission to the poor, weak and helpless ladies between 21 and 55 years. For this we need a certificate from a registered medical practitioner and a letter of introduction from the member of panchayath or from the parish priest."
    />
  );
}

export function OrphanagePage() {
  return (
    <InstitutionTemplate
      bannerTitle="St. Vincent's Orphanage"
      heading="St. Vincent's Orphanage (For the girls 1960)"
      body="It was in 1960 that we began the orphanage for girl children between the age of 5 and 21. We give shelter to the orphans as well as girls from poor families. For 75 children, we receive grant from the government. So far 750 children have passed out from this institution and we are happy to know that all of them are doing well in their respective walks of life. The children are animated by Rev. Sisters and are given tuition classes, meditation, counselling, along with mental and physical relaxation and recreation facilities. Every first Sunday of the month, a meeting is conducted, presided over by a girl selected from themselves. Various cultural programmes form part of the programme. After each meeting, thorough evaluations are made to bring out the talents of these adolescent children."
      admissionText="We receive orphan girls, hailing from financially unsound families, between 5 and 21 years of age. The certificate of destitution from village officer and the letter of introduction from member of panchayath or from the parish priest are to be produced at the time of admission."
    />
  );
}
