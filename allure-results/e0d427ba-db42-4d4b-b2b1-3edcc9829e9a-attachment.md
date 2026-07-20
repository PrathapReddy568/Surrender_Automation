# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - img "Shriram Life Insurance" [ref=e5]
    - generic [ref=e7]: Service Helpdesk - 1800-103-6116
  - generic [ref=e11]:
    - img "Shriram Life Insurance" [ref=e13]
    - generic [ref=e17]:
      - paragraph [ref=e20]: Claim Details
      - generic [ref=e21]:
        - generic [ref=e23]:
          - combobox [active] [ref=e24]:
            - option "Select"
            - option "Disability Claim"
            - option "Critical Illness"
            - option "Death Claim" [selected]
            - option "Health-Cancer Care"
          - generic: Request type
        - generic [ref=e26]:
          - textbox [ref=e27]:
            - /placeholder: " "
          - generic: Enter policy number
      - generic [ref=e28]:
        - button "Back" [ref=e30] [cursor=pointer]
        - button "Proceed" [ref=e32] [cursor=pointer]
  - text:    
```