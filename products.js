// First four are from your screenshots. Those marked sample:true are examples: replace with your real listings.
const p=(id,name,category,price,seller,city,image,description,extra={})=>({id,name,category,price,seller,city,image,description,...extra});
export const CATEGORIES=['Handmade Crafts','Clothing','Jewellery','Food','Beauty','Home Decor'];
export const PRODUCTS=[
p(1,'Hand-thrown ceramic mug set','Handmade Crafts',1450,'Lakshmi Devi','Vijayawada','mug','Wheel-thrown ceramic mugs, shaped and glazed by hand.',{rating:4.9,badge:'Bestseller'}),
p(2,'Hand-glazed serving bowl set','Handmade Crafts',1890,'Lakshmi Devi','Vijayawada','bowl','Serving bowls with a hand-applied glaze.',{rating:4.7}),
p(3,'Hand-painted terracotta planters','Home Decor',890,'Sunita Rao','Visakhapatnam','planter','Terracotta planters painted by hand.',{rating:4.7,badge:'New'}),
p(4,'Decorative clay vase','Home Decor',1320,'Sunita Rao','Visakhapatnam','vase','A clay vase for shelves and tables.',{rating:4.8}),
p(5,'Block print linen kurta','Clothing',1650,'Anjali Varma','Hyderabad','clothing','Sample listing: breathable linen with block prints.',{sample:true}),
p(6,'Oxidised silver earrings','Jewellery',780,'Kavya Reddy','Hyderabad','jewellery','Sample listing: lightweight oxidised finish.',{sample:true}),
p(7,'Millet cookie box','Food',420,'Sample Seller','Guntur','cookie.svg','Sample listing: eggless millet cookies.',{sample:true}),
p(8,'Neem and rose soap set','Beauty',360,'Sample Seller','Warangal','soap.svg','Sample listing: botanical soaps.',{sample:true}),
p(9,'Handloom cotton saree','Clothing',2450,'Sample Seller','Hyderabad','clothing','Sample listing: replace with your own product details.',{sample:true}),
p(10,'Hand-stitched tote bag','Handmade Crafts',550,'Sample Seller','Hyderabad','tote.svg','Sample listing: replace with your own product details.',{sample:true}),
p(11,'Macrame wall hanging','Handmade Crafts',990,'Sample Seller','Hyderabad','macrame.svg','Sample listing: replace with your own product details.',{sample:true}),
p(12,'Embroidered cotton dupatta','Clothing',850,'Sample Seller','Hyderabad','clothing','Sample listing: replace with your own product details.',{sample:true}),
p(13,'Beaded statement necklace','Jewellery',1150,'Sample Seller','Hyderabad','jewellery','Sample listing: replace with your own product details.',{sample:true}),
p(14,'Silver toe ring pair','Jewellery',520,'Sample Seller','Hyderabad','jewellery','Sample listing: replace with your own product details.',{sample:true}),
p(15,'Mango pickle jar','Food',280,'Sample Seller','Hyderabad','pickle.svg','Sample listing: replace with your own product details.',{sample:true}),
p(16,'Ragi ladoo box','Food',390,'Sample Seller','Hyderabad','ladoo.svg','Sample listing: replace with your own product details.',{sample:true}),
p(17,'Rose face mist','Beauty',320,'Sample Seller','Hyderabad','mist.svg','Sample listing: replace with your own product details.',{sample:true}),
p(18,'Herbal hair oil','Beauty',450,'Sample Seller','Hyderabad','oil.svg','Sample listing: replace with your own product details.',{sample:true}),
p(19,'Woven storage basket','Home Decor',760,'Sample Seller','Hyderabad','basket.svg','Sample listing: replace with your own product details.',{sample:true})];
