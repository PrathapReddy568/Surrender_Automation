# Page snapshot

```yaml
- generic [ref=e4]:
  - img "Login Image" [ref=e6]
  - generic [ref=e8]:
    - generic [ref=e9]:
      - heading "Welcome!" [level=4] [ref=e10]
      - heading "Please login to your account" [level=6] [ref=e11]
    - generic [ref=e15]:
      - generic [ref=e16]:
        - textbox "User ID" [ref=e17]:
          - /placeholder: ""
          - text: B594V07
        - generic: User ID
        - img [ref=e19] [cursor=pointer]: 
      - generic [ref=e21]:
        - textbox "Password" [ref=e22]:
          - /placeholder: ""
          - text: shriram
        - generic: Password
        - img [ref=e24] [cursor=pointer]: 
      - generic [ref=e26]:
        - generic [ref=e27]: "Captcha :"
        - img "Captcha Image" [ref=e29]
        - img "refreshicon" [ref=e30] [cursor=pointer]
      - generic [ref=e31]:
        - textbox [active] [ref=e32]: KCA&9
        - generic: Enter Captcha
      - link "Forgot Password?" [ref=e34] [cursor=pointer]:
        - /url: /statimliidpnew/Account/Forget_SEclient_Model
      - button "Login" [ref=e36] [cursor=pointer]
```