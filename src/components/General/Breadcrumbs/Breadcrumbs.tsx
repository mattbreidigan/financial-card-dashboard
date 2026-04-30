import { Breadcrumb } from './Breadcrumb';

export interface BreadcrumbsProps {
  items: Breadcrumb[];
}

const Breadcrumbs = ({ items }: BreadcrumbsProps) => (
  <div className="flex items-center flex-wrap pb3">
    {items.map((item, index) => {
      const isLastCrumb = index === items.length - 1;

      return <Breadcrumb key={index} crumb={item} isLastCrumb={isLastCrumb} />;
    })}
  </div>
);

export default Breadcrumbs;
