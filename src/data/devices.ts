export type DeviceType = 'phone' | 'tablet';

export interface Device {
  name: string;
  type: DeviceType;
  image: string;
}

export interface Brand {
  name: string;
  logo: string;
  devices: Device[];
}

const images = {
  applePhone: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80',
  appleTablet: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=300&q=80',
  samsungPhone: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=300&q=80',
  samsungTablet: 'https://images.unsplash.com/photo-1588702545922-77ac08cf6bb3?auto=format&fit=crop&w=300&q=80',
  googlePhone: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80',
  googleTablet: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=300&q=80',
  sonyPhone: 'https://images.unsplash.com/photo-1525598912003-663126343e1f?auto=format&fit=crop&w=300&q=80',
  huaweiPhone: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&w=300&q=80',
  nokiaPhone: 'https://images.unsplash.com/photo-1542487443-4e89bd4b73b2?auto=format&fit=crop&w=300&q=80',
};

export const brands: Brand[] = [
  {
    name: 'Apple',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/purepng.com-apple-logologobrand-logoiconslogos-251519938788qhgdl_xqyc0y.png',
    devices: [
      { name: 'iPhone 15 Pro Max', type: 'phone', image: images.applePhone },
      { name: 'iPhone 15 Pro', type: 'phone', image: images.applePhone },
      { name: 'iPhone 15', type: 'phone', image: images.applePhone },
      { name: 'iPhone 14 Pro Max', type: 'phone', image: images.applePhone },
      { name: 'iPhone 14 Pro', type: 'phone', image: images.applePhone },
      { name: 'iPhone 14', type: 'phone', image: images.applePhone },
      { name: 'iPhone 13 Pro', type: 'phone', image: images.applePhone },
      { name: 'iPhone 13', type: 'phone', image: images.applePhone },
      { name: 'iPhone 12', type: 'phone', image: images.applePhone },
      { name: 'iPhone 11', type: 'phone', image: images.applePhone },
      { name: 'iPhone SE (2022)', type: 'phone', image: images.applePhone },
      { name: 'iPad Pro 12.9" (6th Gen)', type: 'tablet', image: images.appleTablet },
      { name: 'iPad Pro 11" (4th Gen)', type: 'tablet', image: images.appleTablet },
      { name: 'iPad Air (5th Gen)', type: 'tablet', image: images.appleTablet },
      { name: 'iPad mini (6th Gen)', type: 'tablet', image: images.appleTablet },
      { name: 'iPad (10th Gen)', type: 'tablet', image: images.appleTablet },
    ],
  },
  {
    name: 'Samsung',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944773/530-5309308_samsung-logo-70kb-samsung-india-logo-png-transparent-removebg-preview_mhzbxf.png',
    devices: [
      { name: 'Galaxy S24 Ultra', type: 'phone', image: images.samsungPhone },
      { name: 'Galaxy S24+', type: 'phone', image: images.samsungPhone },
      { name: 'Galaxy S24', type: 'phone', image: images.samsungPhone },
      { name: 'Galaxy S23 Ultra', type: 'phone', image: images.samsungPhone },
      { name: 'Galaxy S23', type: 'phone', image: images.samsungPhone },
      { name: 'Galaxy Z Fold 5', type: 'phone', image: images.samsungPhone },
      { name: 'Galaxy Z Flip 5', type: 'phone', image: images.samsungPhone },
      { name: 'Galaxy A54 5G', type: 'phone', image: images.samsungPhone },
      { name: 'Galaxy Tab S9 Ultra', type: 'tablet', image: images.samsungTablet },
      { name: 'Galaxy Tab S9+', type: 'tablet', image: images.samsungTablet },
      { name: 'Galaxy Tab S9', type: 'tablet', image: images.samsungTablet },
      { name: 'Galaxy Tab A8', type: 'tablet', image: images.samsungTablet },
    ],
  },
  {
    name: 'Google Pixel',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/Google-pixel-wordmark-logo_wmlecz.jpg',
    devices: [
      { name: 'Pixel 8 Pro', type: 'phone', image: images.googlePhone },
      { name: 'Pixel 8', type: 'phone', image: images.googlePhone },
      { name: 'Pixel 7 Pro', type: 'phone', image: images.googlePhone },
      { name: 'Pixel 7', type: 'phone', image: images.googlePhone },
      { name: 'Pixel 7a', type: 'phone', image: images.googlePhone },
      { name: 'Pixel 6 Pro', type: 'phone', image: images.googlePhone },
      { name: 'Pixel 6a', type: 'phone', image: images.googlePhone },
      { name: 'Pixel Fold', type: 'phone', image: images.googlePhone },
      { name: 'Pixel Tablet', type: 'tablet', image: images.googleTablet },
    ],
  },
  {
    name: 'Sony',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/sony-logo-png-transparent_t4elwp.png',
    devices: [
      { name: 'Xperia 1 V', type: 'phone', image: images.sonyPhone },
      { name: 'Xperia 5 V', type: 'phone', image: images.sonyPhone },
      { name: 'Xperia 10 V', type: 'phone', image: images.sonyPhone },
      { name: 'Xperia 1 IV', type: 'phone', image: images.sonyPhone },
      { name: 'Xperia 5 IV', type: 'phone', image: images.sonyPhone },
    ],
  },
  {
    name: 'Huawei',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944714/Huawei_Standard_logo.svg_b4lrzq.png',
    devices: [
      { name: 'P60 Pro', type: 'phone', image: images.huaweiPhone },
      { name: 'Mate X3', type: 'phone', image: images.huaweiPhone },
      { name: 'Mate 50 Pro', type: 'phone', image: images.huaweiPhone },
      { name: 'P50 Pro', type: 'phone', image: images.huaweiPhone },
      { name: 'P50 Pocket', type: 'phone', image: images.huaweiPhone },
      { name: 'MatePad Pro 13.2', type: 'tablet', image: images.samsungTablet },
      { name: 'MatePad 11.5', type: 'tablet', image: images.samsungTablet },
    ],
  },
  {
    name: 'Nokia',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/Nokia-PNG-Clipart-Background_rtvytw.png',
    devices: [
      { name: 'G42 5G', type: 'phone', image: images.nokiaPhone },
      { name: 'X30 5G', type: 'phone', image: images.nokiaPhone },
      { name: 'G22', type: 'phone', image: images.nokiaPhone },
      { name: 'C32', type: 'phone', image: images.nokiaPhone },
      { name: 'XR21', type: 'phone', image: images.nokiaPhone },
      { name: 'T21', type: 'tablet', image: images.googleTablet },
      { name: 'T10', type: 'tablet', image: images.googleTablet },
    ],
  },
];

// Helper function to get all devices from all brands
export const getAllDevices = () => {
  return brands.flatMap(brand => 
    brand.devices.map(device => ({
      ...device,
      brandName: brand.name,
      brandLogo: brand.logo
    }))
  );
};
