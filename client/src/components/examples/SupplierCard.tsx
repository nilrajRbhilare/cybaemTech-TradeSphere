import SupplierCard from '../SupplierCard';

export default function SupplierCardExample() {
  return (
    <div className="max-w-sm">
      <SupplierCard
        id="1"
        name="Global Tech Manufacturing Ltd"
        location="Shenzhen, China"
        verified={true}
        gold={true}
        products={1250}
        responseRate={98}
        onMessage={() => console.log('Message supplier')}
        onViewStore={() => console.log('View store')}
      />
    </div>
  );
}
