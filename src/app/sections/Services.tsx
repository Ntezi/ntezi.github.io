import { services } from '../../data/services';
import { Section } from '../components/Section';

export function Services() {
  return (
    <Section id="services" title="Services">
      <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {services.map((service) => (
          <div key={service.title}>
            <h3 className="text-[17px] font-semibold leading-snug">{service.title}</h3>
            <p className="mt-1 text-[15px] text-slate-600">{service.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
