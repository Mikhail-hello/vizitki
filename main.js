let tirSize
pricePapper=0,
priceForma=0,
pricePrint=0,
sum=0,
color_format="";
let typePapper={
    "Выберите бумагу" :0,
    "Мелованная":6.8,
    "Повышенной белизны":40.5,
    "Лён":45
};
insertPapper();
let html="";
for (type in typePapper)
    html +='<optian value"'=tepe='">'+type +"</option>";
