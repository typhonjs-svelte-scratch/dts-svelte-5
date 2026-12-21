<svelte:options runes={true}/>
<script>
   /**
    * A test header that is long and has
    * several lines with a bunch of extra data.
    *
    * @param onTestFooBar - Yo This is multi-line
    * and stuff
    *
    * and some more text
    *
    * @componentDocumentation
    */

   /** @import { TJSTestProps } from '../types' */

   /** @type {TJSTestProps} */
   let { thing = $bindable(), importType = $bindable(), onkeydown, onTestFooBar } = $props();

   /**
    * Something foo
    */
   export function foo() {}

   export function bar() {}

   /** @type {HTMLDivElement | undefined} */
   let divEl = $state();

   function test()
   {
      divEl?.dispatchEvent(new CustomEvent('test:thing', { bubbles: true, cancelable: true }));

      onTestFooBar?.({ bar: true });
   }
</script>

<div bind:this={divEl}
     {onkeydown}
>
   {thing}
</div>
