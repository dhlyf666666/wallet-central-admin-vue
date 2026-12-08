<template>
  <div>
    <svg-icon icon-class="question" @click="goto" />
  </div>
</template>

<script>
export default {
  name: 'RuoYiDoc',
  data() {
    return {
      url: 'https://github.com/dhlyf666666/wallet-central/tree/main/docs'
    }
  },
  methods: {
    goto() {
      window.open(this.url)
    }
  }
}
</script>