new Vue({
    el: "#appStok",
    data: {
      stok: app._data.stok,
      upbjjList: app._data.upbjjList,
      kategoriList: app._data.kategoriList,
      keyword: "",
      filterKategori: "",
      filterUpbjj: "",
    },
    computed: {
      filteredStok() {
        return this.stok.filter((item) => {
          const cocokKeyword =
            item.kode.toLowerCase().includes(this.keyword.toLowerCase()) ||
            item.judul.toLowerCase().includes(this.keyword.toLowerCase());
          const cocokKategori = this.filterKategori
            ? item.kategori === this.filterKategori
            : true;
          const cocokUpbjj = this.filterUpbjj
            ? item.upbjj === this.filterUpbjj
            : true;
          return cocokKeyword && cocokKategori && cocokUpbjj;
        });
      },
      totalJenis() {
        return this.filteredStok.length;
      },
      totalQty() {
        return this.filteredStok.reduce((sum, item) => sum + item.qty, 0);
      },
    },
  });
  