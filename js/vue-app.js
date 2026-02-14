Vue.component('catalog-item', {
  props: ['item'],
  template: '<div class="card" v-on:click="$emit(`select-item`,item.name, item.category);"><div class="img_container"><img :src="item.preview"/></div><div id="color_input"><div v-for="color in item.colors" v-on:click="$emit(`set-color`,color);" :style="{ backgroundColor: color }" class="color_picker"></div></div><div class="infos"><h2>{{ item.name }}</h2><!--<h4 style="margin-bottom:20px">{{ item.brand }}</h4><p>{{ item.price }}{{ this.$parent.currency }}</p>--></div></div>',
});

Vue.component('catalog-part',{
  props: ['filter'],
  template: '<div class="filter" v-on:click="$emit(`set-filter`,filter.name);"><span>{{filter.name}}</span><img :src="filter.icon" onload="SVGInject(this)"></div>',
});

var app = new Vue({
  el: '#catalog_container',
  data: {
    items: DB.items,
    currency: DB.consts.currency,
    filters: DB.filters,
    currentFilter: "Deck",
    currentDeck: "none",
	  currentTrucks: "none",
	  currentWheels: "none",
    currentGrip: "none",
    currentColor: "",
    isCurrentColor: false,
    selectedDeck: "none",
	  selectedTrucks: "none",
	  selectedWheels: "none",
    selectedGrip: "none",
  },
  methods: {
    setColor: function(color) {
      this.currentColor = color;
      this.isCurrentColor = true;
      if ([Parts.Trucks, Parts.Wheels].includes(app.currentFilter)) {
      var partColor = new THREE.Color(this.currentColor);
      State[app.currentFilter].Material.color = partColor;
  }
    },
    setFilter: function(filter) {
      this.currentFilter = filter;
      $('#catalog_parts').hide();
      $('#list_container').show();

      HoldState(filter);
      controls.saveState();
      
      switch(filter) {
        case Parts.Deck:
          controls.target = new THREE.Vector3(0,0,0);
          break;
        case Parts.Trucks:
          var target = State.Deck.Slots[0].Loc;
          var pos = target + Math.sign(target.y) * new THREE.Vector3(0, 0.1, 0);
          camera.position = pos;
          controls = new THREE.OrbitControls(camera, renderer.domElement);
          controls.target = target;
          break;
        case Parts.Wheels:
          break;
        case Parts.Grip:
          break;
      }
    },
    selectItem: function(name,category) {
      switch(category) {
        case Parts.Deck:
          this.currentDeck = name;
          setDeck(name);
          break;
        case Parts.Trucks:
          this.currentTrucks = name;
          setTrucks(name);
          break;
        case Parts.Wheels:
          this.currentWheels = name;
          setWheels(name);
          break;
        case Parts.Grip:
          this.currentGrip = name;
          setGrip(name);
          break;
      }
    },
  },
  mounted: function () {
    $('#list_container').hide();    
    $('.filter:contains("Deck")').addClass('active');

    var parms = new URLSearchParams(document.location.search);
    InitBuild(
      parms.get("d"),
      parms.get("t"),
      parms.get("tc"),
      parms.get("w"),
      parms.get("wc")
    );
  },
});

// Not vue function
$( document ).ready(function() {
  // cancel
  $( "#button_decline" ).click(function() {
    $('#list_container').hide();
    $('#catalog_parts').show();

    RestoreState();
    controls.reset();
  });
  // confirm
  $( "#button_confirm" ).click(function() {
    $('#list_container').hide();
    $('#catalog_parts').show();
    currentDeck = $(".currentDeck").text();
    $(".selectedDeck").text(currentDeck);
    currentTrucks = $(".currentTrucks").text();
    $(".selectedTrucks").text(currentTrucks);
    currentWheels = $(".currentWheels").text();
    $(".selectedWheels").text(currentWheels);
    currentGrip = $(".currentGrip").text();
    $(".selectedGrip").text(currentGrip);

    controls.reset();
  });
  // copy link
  $( "#copy_link_button" ).click(function() {
    var copyLink = StateToLink();
    var dummy = document.createElement("input");
    document.body.appendChild(dummy);
    dummy.setAttribute("id", "dummy_id");
    document.getElementById("dummy_id").value=copyLink;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
    $( "#copy_link_button" ).addClass("link_copied");
    $( "#copy_link_button span" ).text("LINK COPIED");
    setTimeout(function(){
      $( "#copy_link_button" ).removeClass("link_copied");
      $( "#copy_link_button span" ).text("COPY LINK");
      },1000);
  });
});

// hover animation on "done" button
let btn = document.querySelector('#done_button');
btn.addEventListener('mousemove', e => {
  let rect = e.target.getBoundingClientRect();
  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;
  btn.style.setProperty('--x', x + 'px');
  btn.style.setProperty('--y', y + 'px');
});

// close popup
$( "#close_cross" ).click(function() {
  $('#share_popup_container').hide();
});
$( "#popup_overlay" ).click(function() {
  $('#share_popup_container').hide();
});
