/*! react-leaflet-deflate v3.3.0 | MIT */
'use strict';

var React = require('react');
var reactLeaflet = require('react-leaflet');
var L = require('leaflet');
var MarkerCluster = require('leaflet.markercluster');
require('Leaflet.Deflate');

function _interopNamespaceDefault(e) {
	var n = Object.create(null);
	if (e) {
		Object.keys(e).forEach(function (k) {
			if (k !== 'default') {
				var d = Object.getOwnPropertyDescriptor(e, k);
				Object.defineProperty(n, k, d.get ? d : {
					enumerable: true,
					get: function () { return e[k]; }
				});
			}
		});
	}
	n.default = e;
	return Object.freeze(n);
}

var MarkerCluster__namespace = /*#__PURE__*/_interopNamespaceDefault(MarkerCluster);

function Deflate(props) {
  const map = reactLeaflet.useMap();
  const deflateLayerRef = React.useRef(null);
  React.useEffect(() => {
    const { data, markerCluster } = props;
    if (deflateLayerRef.current) {
      map.removeLayer(deflateLayerRef.current);
    }
    const deflateProps = { ...props };
    if (markerCluster) {
      initMapClasses();
      const markerLayer = typeof L.markerClusterGroup === "function" ? L.markerClusterGroup() : new MarkerCluster__namespace.MarkerClusterGroup();
      deflateProps.markerLayer = markerLayer;
    }
    const newDeflateLayer = new L.Deflate(deflateProps);
    L.geoJSON(data, props).addTo(newDeflateLayer);
    deflateLayerRef.current = newDeflateLayer;
    map.addLayer(newDeflateLayer);
    return () => {
      if (deflateLayerRef.current) {
        map.removeLayer(deflateLayerRef.current);
      }
    };
  }, [props, map]);
  const initMapClasses = () => {
    const container = map.getContainer();
    const mapClassName = container.className;
    const isAnimClassApplied = mapClassName.indexOf("leaflet-cluster-anim") !== -1;
    const isStyledClassApplied = mapClassName.indexOf("marker-cluster-styled") !== -1;
    const isAnimatedClassApplied = mapClassName.indexOf("marker-cluster-animated") !== -1;
    !isAnimClassApplied && L.DomUtil.addClass(container, "leaflet-cluster-anim");
    !isStyledClassApplied && L.DomUtil.addClass(container, "marker-cluster-styled");
    !isAnimatedClassApplied && L.DomUtil.addClass(container, "marker-cluster-animated");
  };
  return null;
}

module.exports = Deflate;
//# sourceMappingURL=index.cjs.map
