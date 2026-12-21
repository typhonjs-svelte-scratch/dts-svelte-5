<script>
   /**
    * A test header that is long and has
    * several lines with a bunch of extra data.
    *
    * @param {CustomEvent<TestEvent>} test:foo:bar - Yo This is multi-line
    * and stuff
    *
    * and some more text
    * @hidden
    * @componentDocumentation
    */

   /**
    * @import { TestEvent } from './index.js'
    *
    * @import { TypeAlias } from './types'
    */

   import { createEventDispatcher } from 'svelte';

   /**
    * Some info that has data over several
    * lines.
    *
    * Because
    *
    * @type {string | undefined}
    */
   export let thing = void 0;

   /**
    * Test for import types.
    *
    * @type {TypeAlias | undefined}
    */
   export let importType = void 0;

   /**
    * Something foo
    */
   export function foo() {}

   export function bar() {}

   const dispatch = createEventDispatcher();

   /** @type {HTMLDivElement|undefined} */
   let divEl;

   function test()
   {
      divEl.dispatchEvent(new CustomEvent('test:thing', { bubbles: true, cancelable: true }));

      dispatch('test:foo:bar', { bar: true });
   }
</script>

<div bind:this={divEl}
     on:keydown
>
   {thing}
</div>
