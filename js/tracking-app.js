new Vue({
    el: "#appTracking",
    data: {
      doNumber: "",
      dataDO: null,
      trackingList: app._data.tracking,
      paketList: app._data.paket,
      searched: false,
      showWatcherMsg: false,
    },
    methods: {
      cariDO() {
        const no = this.doNumber.trim().toUpperCase();
        this.dataDO = this.trackingList[no] || null;
        this.searched = true;
      },
      namaPaket(kodePaket) {
        const paket = this.paketList.find((p) => p.kode === kodePaket);
        return paket ? paket.nama : "-";
      },
    },
  });
  