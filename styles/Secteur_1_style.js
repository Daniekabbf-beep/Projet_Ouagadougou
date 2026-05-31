var size = 0;
var placement = 'point';
function categories_Secteur_1(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'ARRDT_1':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(203, 93, 19, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_10':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(21, 255, 255, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_11':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(205, 184, 65, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_12':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(144, 51, 225, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_2':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(23, 167, 211, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_3':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(44, 223, 169, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_4':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(103, 172, 0, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_5':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(241, 255, 119, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_6':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(235, 123, 233, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_7':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(238, 26, 40, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_8':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(144, 136, 228, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ARRDT_9':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(34, 139, 34, 0.9)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.5}),fill: new ol.style.Fill({color: 'rgba(230, 92, 166, 0.75)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_Secteur_1 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("ARRDT");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_Secteur_1(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
