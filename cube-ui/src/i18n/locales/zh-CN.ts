export default {
  translation: {
    // 通用
    common: {
      home: '首页',
      confirm: '确认',
      cancel: '取消',
      save: '保存',
      delete: '删除',
      edit: '编辑',
      search: '搜索',
      reset: '重置',
      submit: '提交',
      loading: '加载中...',
      noData: '暂无数据',
      of: '共',
      items: '条',
      componentLoadFailed: '组件 "{path}" 加载失败',
      all: '全部',
      success: '成功',
      failure: '失败',
      error: '错误',
      add: '添加',
      update: '更新',
      title: '标题',
      value: '数值',
      description: '描述',
      text: '文本',
      content: '内容',
      small: '小',
      medium: '中',
      large: '大',
      select: '选择',
      placeholder: '请输入...',
      required: '必填项',
      updating: '更新中...',
      resize: '调整大小',
    },

    // 错误信息
    errors: {
      unauthorized: '未授权',
      unauthorizedClearing: '未授权 - 清除认证信息',
      tokenInvalidOrExpired: '认证令牌无效或已过期',
      forbidden: '禁止访问 - 权限不足',
      notFound: '资源未找到',
      serverError: '服务器内部错误',
      serverUnavailable: '后端服务已停止，请检查后端服务是否已启动',
      apiError: 'API 错误 (状态码 {status}): {message}',
      noResponse: '服务器无响应: {message}',
      requestSetupError: '请求配置错误: {message}',
      requestFailed: '请求失败',
    },

    // 登录页面
    login: {
      title: 'Cube',
      subtitle: '',
      username: '用户名',
      password: '密码',
      loginButton: '登录',
      forgotPassword: '忘记密码？',
      register: '注册账号',
      rememberMe: '记住我',
      validationError: '请输入用户名和密码',
      loginError: '登录失败，请检查用户名和密码',
      loginSuccess: '登录成功',
    },

    // 注册页面
    register: {
      title: '注册账号',
      subtitle: '创建您的Cube账户',
      username: '用户名',
      password: '密码',
      confirmPassword: '确认密码',
      email: '邮箱',
      description: '描述',
      registerButton: '注册',
      backToLogin: '返回登录',
      validationError: '请填写所有必填字段',
      passwordMismatchError: '两次输入的密码不一致',
      emailError: '请输入有效的邮箱地址',
      usernameError: '用户名至少需要3个字符',
      passwordError: '密码至少需要6个字符',
      registerSuccess: '注册成功！',
      registerSuccessMessage: '您的账户已创建成功，现在可以登录了。',
      registerError: '注册失败，请重试',
      usernameExistsError: '用户名已存在',
      emailExistsError: '邮箱已被注册',
    },

    // 导航菜单
    menu: {
      dashboard: '仪表盘',
      workflow: '工作流管理',
      user: '用户管理',
      settings: '系统设置',
      menu_management: '菜单管理',
      mine: '我的',
      userProfile: '个人信息',
      changePassword: '修改密码',
    },

    // 头部
    header: {
      notifications: '通知',
      profile: '个人信息',
      changePassword: '修改密码',
      logout: '退出登录',
      noNotifications: '暂无通知',
    },

    // 面包屑
    breadcrumb: {
      home: '首页',
    },

    // 菜单管理
    menuManagement: {
      title: '菜单管理',
      refresh: '刷新',
      createMenu: '新建菜单',
      editMenu: '编辑菜单',
      deleteMenu: '删除菜单',
      addChild: '添加子节点',
      confirmDelete: '确认删除',
      deleteWarning: '确定要删除菜单吗?',
      deleteWithChildren: '此菜单包含 {{count}} 个子菜单,删除后子菜单也会被删除。',
      noData: '暂无菜单数据,点击"新建菜单"开始添加',
      loadError: '加载失败: {message}',
      backendTip: '提示: 请确保后端服务运行在 {url}',

      // 表单
      form: {
        menuName: '菜单名称',
        menuNameRequired: '菜单名称不能为空',
        menuNameEng: '菜单英文名称',
        menuNameEngRequired: '菜单英文名称不能为空',
        menuPath: '菜单路径',
        menuPathPlaceholder: '/home/example',
        menuPathRequired: '菜单路径不能为空',
        iconCls: '图标类名',
        iconClsPlaceholder: '如: DashboardIcon',
        parentMenu: '父级菜单',
        noParent: '无(顶级菜单)',
        sort: '排序',
        component: '组件路径',
        componentPlaceholder: '如: src/pages/Dashboard',
        componentRequired: '组件路径不能为空',
        submitting: '提交中...',
        submit: '确定',
      },

      // 操作提示
      message: {
        createSuccess: '菜单创建成功',
        updateSuccess: '菜单更新成功',
        deleteSuccess: '菜单删除成功',
        createFailed: '菜单创建失败',
        updateFailed: '菜单更新失败',
        deleteFailed: '菜单删除失败',
      },
    },

    // 角色管理
    roleManagement: {
      // 字段
      roleId: '角色ID',
      roleName: '角色名称',
      description: '描述',
      createdTime: '创建时间',
      updatedTime: '更新时间',
      operations: '操作',

      // 按钮
      search: '查询',
      create: '新建',
      batchDelete: '批量删除',
      edit: '编辑',
      delete: '删除',
      save: '保存',
      cancel: '取消',

      // 对话框
      createRole: '新建角色',
      editRole: '编辑角色',

      // 表格
      noData: '暂无数据',
      rowsPerPage: '每页行数:',
      displayedRows: '{from}-{to} 共 {count} 条',

      // 提示
      confirmDelete: '确定要删除这个角色吗?',
      confirmBatchDelete: '确定要删除选中的 {{count}} 个角色吗?',
      deleteWarning: '确定要删除这个角色吗?',
      selectFirst: '请先选择要删除的角色',
      loadError: '加载失败: {message}',

      // 成功消息
      createSuccess: '角色创建成功',
      updateSuccess: '角色更新成功',
      deleteSuccess: '角色删除成功',
      batchDeleteSuccess: '批量删除成功',

      // 错误消息
      saveFailed: '保存失败: {error}',
      deleteFailed: '删除失败: {error}',
      batchDeleteFailed: '批量删除失败: {error}',
    },

    permissionManagement: {
      title: '',
      roleList: '角色列表',
      userTab: '用户',
      menuTab: '菜单',
      tabsAriaLabel: '权限管理标签页',
      addUsers: '添加用户',
      addMenus: '添加菜单',
      deleteSelected: '删除选中',
      confirmDelete: '确定要删除选中的 {count} 项吗?',
      saveSuccess: '保存成功',
      saveFailed: '保存失败',
      deleteSuccess: '删除成功',
    },

    // 用户管理
    userManagement: {
      // 字段
      userId: '用户ID',
      username: '用户名',
      password: '密码',
      email: '邮箱',
      description: '描述',
      status: '状态',
      isSuperAdmin: '超级管理员',
      createdTime: '创建时间',
      operations: '操作',

      // 按钮
      search: '查询',
      create: '新建',
      batchDelete: '批量删除',
      edit: '编辑',
      delete: '删除',
      save: '保存',
      cancel: '取消',

      // 对话框
      createUser: '新建用户',
      editUser: '编辑用户',

      // 表格
      noData: '暂无数据',
      rowsPerPage: '每页行数:',

      // 提示
      confirmDelete: '确定要删除这个用户吗?',
      confirmBatchDelete: '确定要删除选中的 {{count}} 个用户吗?',
      deleteWarning: '确定要删除这个用户吗?',
      selectFirst: '请先选择要删除的用户',
      passwordHint: '留空则不修改密码',

      // 状态选项
      all: '全部',
      active: '激活',
      inactive: '未激活',
      yes: '是',
      no: '否',

      // 成功消息
      createSuccess: '用户创建成功',
      updateSuccess: '用户更新成功',
      deleteSuccess: '用户删除成功',
      batchDeleteSuccess: '批量删除成功',
      
      // 验证消息
      invalidEmail: '请输入有效的邮箱地址',
    },

    // 系统日志管理
    sysLogManagement: {
      // 字段
      username: '用户名',
      operation: '操作',
      method: '方法',
      params: '参数',
      status: '状态',
      ip: 'IP地址',
      createdTime: '创建时间',
      createdTimeStart: '开始时间',
      createdTimeEnd: '结束时间',
      operations: '操作',

      // 按钮
      search: '查询',
      batchDelete: '批量删除',
      delete: '删除',

      // 表格
      noData: '暂无数据',
      rowsPerPage: '每页行数:',

      // 提示
      confirmDelete: '确定要删除这条日志吗?',
      confirmBatchDelete: '确定要删除选中的 {{count}} 条日志吗?',
      deleteWarning: '确定要删除这条日志吗?',
      selectFirst: '请先选择要删除的日志',

      // 成功消息
      deleteSuccess: '日志删除成功',
      batchDeleteSuccess: '批量删除成功',
    },

    // 用户信息修改
    userProfile: {
      title: '个人信息',
      avatar: '头像',
      username: '用户名',
      password: '密码',
      email: '邮箱',
      description: '个人描述',
      edit: '编辑',
      save: '保存',
      cancel: '取消',
      usernameNotEditable: '用户名不可修改',
      passwordNotEditable: '密码不可修改',
      updateSuccess: '个人信息更新成功',
      updateFailed: '个人信息更新失败: {error}',
      emailRequired: '邮箱不能为空',
      invalidEmail: '请输入有效的邮箱地址',
      loading: '加载中...',
    },

    // 修改密码
    changePassword: {
      title: '修改密码',
      oldPassword: '当前密码',
      newPassword: '新密码',
      confirmPassword: '确认新密码',
      changeButton: '修改密码',
      oldPasswordRequired: '请输入当前密码',
      newPasswordRequired: '请输入新密码',
      confirmPasswordRequired: '请确认新密码',
      passwordMismatch: '两次输入的密码不一致',
      changeSuccess: '密码修改成功',
      changeFailed: '密码修改失败: {error}',
      newPasswordMinLength: '新密码至少需要6个字符',
    },

    // 仪表盘
    dashboard: {
      title: '仪表盘',
      totalUsers: '总用户数',
      totalUsersDesc: '系统注册用户总数',
      totalWorkflows: '工作流数',
      totalWorkflowsDesc: '活跃工作流数量',
      activeTasks: '活跃任务',
      activeTasksDesc: '当前执行中的任务',
      completionRate: '完成率',
      completionRateDesc: '任务平均完成率',
    },

    // 工作区
    workspace: {
      title: '工作空间',
      addWidget: '添加小部件',
      dragging: '拖拽中',
      selectWorkspace: '选择工作区',
      defaultWorkspace: '默认工作区',
      noWorkspace: '暂无工作区',
      noWidgets: '暂无小部件',
      noWidgetsDescription: '点击下方按钮添加您需要的小部件',
      loading: '加载中...',
      // 工作区对话框
      dialog: {
        title: '工作区管理',
        create: '新建工作区',
        edit: '编辑工作区',
        name: '工作区名称',
        nameRequired: '工作区名称不能为空',
        description: '工作区描述',
      },
      // 删除工作区
      delete: {
        content: '确定要删除工作区"{{name}}"吗？此操作不可撤销。',
      },
    },

    // 小部件
    widget: {
      chartPlaceholder: '图表占位符',
      tablePlaceholder: '表格占位符',
      textContent: '文本内容',
    },

    // 添加小部件对话框
    addWidgetDialog: {
      title: '添加小部件',
      selectWidget: '选择小部件',
      selectSize: '选择大小',
      searchPlaceholder: '搜索小部件...',
      ariaLabel: '小部件选择标签页',
      categories: {
        charts: '图表',
        reports: '报告',
        statistics: '统计',
        other: '其他',
      },
      widgets: {
        statistic: {
          name: '统计卡片',
          description: '显示带数值和描述的关键指标',
          preview: '1234\n总用户数',
        },
        chart: {
          name: '饼图',
          description: '以饼图格式显示数据分布',
          preview: '📊\n饼图预览',
        },
        barChart: {
          name: '柱状图',
          description: '以柱状图格式比较数据',
          preview: '📈\n柱状图预览',
        },
        lineChart: {
          name: '折线图',
          description: '以折线图格式显示趋势',
          preview: '📉\n折线图预览',
        },
        table: {
          name: '表格',
          description: '以表格格式显示详细数据',
          preview: '标题1 | 标题2\n数据1 | 数据2',
        },
        text: {
          name: '文本',
          description: '显示自定义文本内容',
          preview: '这是文本小部件的预览',
        },
        activity: {
          name: '活动动态',
          description: '显示最近的活动记录',
          preview: '用户A完成了任务B\n用户C创建了问题D',
        },
        calendar: {
          name: '日历',
          description: '显示日历视图',
          preview: '📅\n2023年11月',
        },
      },
      sizes: {
        small: {
          description: '小尺寸小部件',
        },
        medium: {
          description: '标准尺寸小部件',
        },
        large: {
          description: '全宽尺寸小部件',
        },
      },
    },

    // 编辑小部件对话框
    editWidgetDialog: {
      title: '编辑小部件',
      textLabel: '文本内容',
      errors: {
        titleRequired: '请输入小部件标题',
        valueRequired: '请输入统计数值',
        textRequired: '请输入文本内容',
        updateFailed: '更新小部件失败',
      },
    },

    // 调整小部件大小对话框
    resizeWidgetDialog: {
      title: '调整小部件大小: {{widgetTitle}}',
    },
  },
};