ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-196029.052408, 1373998.144076, -137764.778808, 1402899.073441]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Secteur_1 = new ol.format.GeoJSON();
var features_Secteur_1 = format_Secteur_1.readFeatures(json_Secteur_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Secteur_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Secteur_1.addFeatures(features_Secteur_1);
var lyr_Secteur_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Secteur_1, 
                style: style_Secteur_1,
                popuplayertitle: 'Secteur',
                interactive: true,
    title: 'Secteur<br />\
    <img src="styles/legend/Secteur_1_0.png" /> ARRDT_1<br />\
    <img src="styles/legend/Secteur_1_1.png" /> ARRDT_10<br />\
    <img src="styles/legend/Secteur_1_2.png" /> ARRDT_11<br />\
    <img src="styles/legend/Secteur_1_3.png" /> ARRDT_12<br />\
    <img src="styles/legend/Secteur_1_4.png" /> ARRDT_2<br />\
    <img src="styles/legend/Secteur_1_5.png" /> ARRDT_3<br />\
    <img src="styles/legend/Secteur_1_6.png" /> ARRDT_4<br />\
    <img src="styles/legend/Secteur_1_7.png" /> ARRDT_5<br />\
    <img src="styles/legend/Secteur_1_8.png" /> ARRDT_6<br />\
    <img src="styles/legend/Secteur_1_9.png" /> ARRDT_7<br />\
    <img src="styles/legend/Secteur_1_10.png" /> ARRDT_8<br />\
    <img src="styles/legend/Secteur_1_11.png" /> ARRDT_9<br />' });
var format_Route_2 = new ol.format.GeoJSON();
var features_Route_2 = format_Route_2.readFeatures(json_Route_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Route_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route_2.addFeatures(features_Route_2);
var lyr_Route_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route_2, 
                style: style_Route_2,
                popuplayertitle: 'Route',
                interactive: true,
                title: '<img src="styles/legend/Route_2.png" /> Route'
            });
var format_Localit_secteur_3 = new ol.format.GeoJSON();
var features_Localit_secteur_3 = format_Localit_secteur_3.readFeatures(json_Localit_secteur_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localit_secteur_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localit_secteur_3.addFeatures(features_Localit_secteur_3);
var lyr_Localit_secteur_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localit_secteur_3, 
                style: style_Localit_secteur_3,
                popuplayertitle: 'Localité_secteur',
                interactive: true,
                title: '<img src="styles/legend/Localit_secteur_3.png" /> Localité_secteur'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Secteur_1.setVisible(true);lyr_Route_2.setVisible(true);lyr_Localit_secteur_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Secteur_1,lyr_Route_2,lyr_Localit_secteur_3];
lyr_Secteur_1.set('fieldAliases', {'NUM_SECTEU': 'NUM_SECTEU', 'NOM_SECETE': 'NOM_SECETE', 'ARRDT': 'ARRDT', });
lyr_Route_2.set('fieldAliases', {'Nom': 'Nom', 'Cl_admin': 'Cl_admin', 'Revetement': 'Revetement', 'Praticab': 'Praticab', 'Nb_chausse': 'Nb_chausse', });
lyr_Localit_secteur_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nom': 'Nom', 'Statut': 'Statut', 'Nom_admin': 'Nom_admin', });
lyr_Secteur_1.set('fieldImages', {'NUM_SECTEU': 'TextEdit', 'NOM_SECETE': 'TextEdit', 'ARRDT': 'TextEdit', });
lyr_Route_2.set('fieldImages', {'Nom': 'TextEdit', 'Cl_admin': 'TextEdit', 'Revetement': 'Range', 'Praticab': 'TextEdit', 'Nb_chausse': 'Range', });
lyr_Localit_secteur_3.set('fieldImages', {'OBJECTID': 'Range', 'Nom': 'TextEdit', 'Statut': 'TextEdit', 'Nom_admin': 'TextEdit', });
lyr_Secteur_1.set('fieldLabels', {'NUM_SECTEU': 'header label - always visible', 'NOM_SECETE': 'no label', 'ARRDT': 'no label', });
lyr_Route_2.set('fieldLabels', {'Nom': 'header label - always visible', 'Cl_admin': 'header label - always visible', 'Revetement': 'no label', 'Praticab': 'no label', 'Nb_chausse': 'no label', });
lyr_Localit_secteur_3.set('fieldLabels', {'OBJECTID': 'header label - always visible', 'Nom': 'header label - always visible', 'Statut': 'header label - always visible', 'Nom_admin': 'header label - always visible', });
lyr_Localit_secteur_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});