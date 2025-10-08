import ProductCard from '../ProductCard';
import productImg from '@assets/generated_images/Bluetooth_speaker_product_photo_f06e4717.png';

export default function ProductCardExample() {
  return (
    <div className="max-w-sm">
      <ProductCard
        id="1"
        image={productImg}
        name="Wireless Bluetooth Speaker Premium Sound Quality"
        price={{ min: 15.50, max: 22.00, currency: '$' }}
        moq={100}
        supplier={{ name: "Tech Electronics Co., Ltd", verified: true }}
        rating={4.8}
        orders={2450}
        onClick={() => console.log('Product clicked')}
      />
    </div>
  );
}
