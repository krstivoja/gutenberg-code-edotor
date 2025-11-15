# Groups

We need to convert those

```
<div class="some-class"></div>
<div class="type-group some-class"></div>
<div class="type-row some-class"></div>
<div class="type-stack some-class"></div>
<div class="type-grid some-class"></div>
```

to this. On parsing remove type-* class names also i have added some-class name as an example to know where o store class names and how to manage them

```
<!-- wp:group {"className":"some-class","layout":{"type":"constrained"}} -->
<div class="wp-block-group some-class"></div>
<!-- /wp:group -->

<!-- wp:group {"className":"some-class","layout":{"type":"constrained"}} -->
<div class="wp-block-group some-class"></div>
<!-- /wp:group -->

<!-- wp:group {"className":"some-class","layout":{"type":"flex","flexWrap":"nowrap"}} -->
<div class="wp-block-group some-class"></div>
<!-- /wp:group -->

<!-- wp:group {"className":"some-class","layout":{"type":"flex","orientation":"vertical"}} -->
<div class="wp-block-group some-class"></div>
<!-- /wp:group -->

<!-- wp:group {"className":"some-class","layout":{"type":"grid"}} -->
<div class="wp-block-group some-class"></div>
<!-- /wp:group -->
```