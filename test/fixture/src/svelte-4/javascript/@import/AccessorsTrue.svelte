<svelte:options accessors={true}/>
<script>
   /**
    * A test for `svelte:options` accessors.
    *
    * @componentDocumentation
    */

   /**
    * @import { TypeAlias } from './types'
    */

   /**
    * Some info
    *
    * @type {string | undefined}
    */
   export let thing = void 0;

   /**
    * Test import types for accessors.
    *
    * @type {TypeAlias | undefined}
    */
   export let typeAlias = void 0;

   /**
    * @param {boolean} bar -
    */
   export function foo(bar) {}
</script>
<slot>{thing}</slot>
