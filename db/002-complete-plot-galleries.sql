UPDATE public.estatiq_properties AS property
SET images = array_append(property.images, patch.extra_image)
FROM (
  VALUES
    (39, 'dzialka-z-dobrym-dojazdem-poznan', ARRAY['/images/properties/plot-08.jpg', '/images/properties/plot-07.jpg', '/images/properties/plot-11.jpg'], '/images/properties/plot-05.jpg'),
    (42, 'teren-z-widokiem-na-wzgorza-krakow', ARRAY['/images/properties/plot-15.jpg', '/images/properties/plot-03.jpg', '/images/properties/plot-07.jpg'], '/images/properties/plot-12.jpg')
) AS patch(id, slug, original_images, extra_image)
WHERE property.id = patch.id
  AND property.slug = patch.slug
  AND property.images = patch.original_images;
