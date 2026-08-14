import type { ServicePackage } from "@/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";

type ServiceListProps = {
  services: ServicePackage[];
};

export function ServiceList({ services }: ServiceListProps) {
  const featured = services.filter((service) => service.featured);
  const rest = services.filter((service) => !service.featured);

  return (
    <div className="space-y-8">
      {featured.map((service) => (
        <ServiceCard key={service.id} service={service} featured />
      ))}
      {rest.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}
